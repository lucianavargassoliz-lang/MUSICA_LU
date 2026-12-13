
const TOLERANCIA = 38; // qué tan distinto puede ser un píxel y seguir siendo "fondo"
const LADO_MAX = 900; // achica imágenes enormes para que sea rápido

const cache = new Map<string, Promise<string | null>>();

export function quitarFondo(src: string): Promise<string | null> {
  if (!cache.has(src)) cache.set(src, procesar(src).catch(() => null));
  return cache.get(src)!;
}

async function procesar(src: string): Promise<string | null> {
  const img = new Image();
  await new Promise<void>((ok, mal) => {
    img.onload = () => ok();
    img.onerror = () => mal(new Error("no carga"));
    img.src = src;
  });

  const escala = Math.min(1, LADO_MAX / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.round(img.naturalWidth * escala);
  const h = Math.round(img.naturalHeight * escala);
  if (!w || !h) return null;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(img, 0, 0, w, h);
  const datos = ctx.getImageData(0, 0, w, h);
  const p = datos.data;

  const borde: number[] = [];
  for (let x = 0; x < w; x++) borde.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) borde.push(y * w, y * w + w - 1);

  const transparentes = borde.filter((i) => p[i * 4 + 3] < 20).length;
  if (transparentes > borde.length * 0.5) return null;

  const grupos = new Map<string, { n: number; r: number; g: number; b: number }>();
  for (const i of borde) {
    const r = p[i * 4], g = p[i * 4 + 1], b = p[i * 4 + 2];
    const k = `${r >> 4},${g >> 4},${b >> 4}`;
    const gr = grupos.get(k) ?? { n: 0, r: 0, g: 0, b: 0 };
    gr.n++; gr.r += r; gr.g += g; gr.b += b;
    grupos.set(k, gr);
  }
  const orden = [...grupos.values()].sort((a, b) => b.n - a.n);
  const color = (g: { n: number; r: number; g: number; b: number }) => [g.r / g.n, g.g / g.n, g.b / g.n];
  let fondos: number[][];
  if (orden[0].n >= borde.length * 0.55) {
    // Fondo de un solo color (blanco, gris, etc.)
    fondos = [color(orden[0])];
  } else if (orden[1] && orden[0].n + orden[1].n >= borde.length * 0.75) {
   
    fondos = [color(orden[0]), color(orden[1])];
  } else {
    return null; // no es un fondo liso
  }

  const distancia = (i: number) => {
    const r = p[i * 4], g = p[i * 4 + 1], b = p[i * 4 + 2];
    return Math.min(...fondos.map((f) => Math.hypot(r - f[0], g - f[1], b - f[2])));
  };

  // --- 2. Relleno desde los bordes ---
  const esFondo = new Uint8Array(w * h);
  const pila: number[] = [];
  for (const i of borde) {
    if (!esFondo[i] && distancia(i) < TOLERANCIA) {
      esFondo[i] = 1;
      pila.push(i);
    }
  }
  while (pila.length) {
    const i = pila.pop()!;
    const x = i % w;
    const vecinos = [i - w, i + w, x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1];
    for (const v of vecinos) {
      if (v < 0 || v >= w * h || esFondo[v]) continue;
      if (distancia(v) < TOLERANCIA) {
        esFondo[v] = 1;
        pila.push(v);
      }
    }
  }

  for (let vuelta = 0; vuelta < 3; vuelta++) {
    const marcar: number[] = [];
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        if (esFondo[i]) continue;
        let n = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) n += esFondo[i + dy * w + dx];
        if (n >= 5) marcar.push(i);
      }
    }
    for (const i of marcar) esFondo[i] = 1;
  }

  const visto = new Uint8Array(w * h);
  const minimo = w * h * 0.01;
  for (let inicio = 0; inicio < w * h; inicio++) {
    if (esFondo[inicio] || visto[inicio]) continue;
    const pedazo: number[] = [inicio];
    visto[inicio] = 1;
    for (let k = 0; k < pedazo.length; k++) {
      const i = pedazo[k];
      const x = i % w;
      const vecinos = [i - w, i + w, x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1];
      for (const v of vecinos) {
        if (v < 0 || v >= w * h || esFondo[v] || visto[v]) continue;
        visto[v] = 1;
        pedazo.push(v);
      }
    }
    if (pedazo.length < minimo) for (const i of pedazo) esFondo[i] = 1;
  }

  for (let i = 0; i < w * h; i++) {
    if (esFondo[i]) {
      p[i * 4 + 3] = 0;
      continue;
    }
    const x = i % w;
    const tocaFondo =
      (i >= w && esFondo[i - w]) || (i < w * (h - 1) && esFondo[i + w]) ||
      (x > 0 && esFondo[i - 1]) || (x < w - 1 && esFondo[i + 1]);
    if (tocaFondo) {
      const a = Math.min(1, distancia(i) / (TOLERANCIA * 2.5));
      p[i * 4 + 3] = Math.round(p[i * 4 + 3] * a);
    }
  }

  ctx.putImageData(datos, 0, 0);
  const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/png"));
  return blob ? URL.createObjectURL(blob) : null;
}
