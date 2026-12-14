"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const ARCHIVO = "/audio/canciones/GooGooo.mp3";
const VOLUMEN = 0.1000;
const CLAVE = "musica-fondo"; 

type Contexto = {
  sonando: boolean;
  disponible: boolean;
  alternar: () => void;
  registrarBarras: (el: HTMLElement | null) => void;
};

const Ctx = createContext<Contexto | null>(null);

export function MusicaFondoProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const analizador = useRef<AnalyserNode | null>(null);
  const contexto = useRef<AudioContext | null>(null);
  const barras = useRef(new Set<HTMLElement>());
  const pausadaPorOtro = useRef(false);
  const [sonando, setSonando] = useState(false);
  const [disponible, setDisponible] = useState(true);

  const prepararAnalizador = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || contexto.current) return;
    try {
      const ac = new AudioContext();
      const fuente = ac.createMediaElementSource(audio);
      const an = ac.createAnalyser();
      an.fftSize = 64;
      an.smoothingTimeConstant = 0.8;
      fuente.connect(an).connect(ac.destination);
      contexto.current = ac;
      analizador.current = an;
    } catch {
      // Si el navegador no lo permite, la música suena igual (sin barras reales)
    }
  }, []);

  const reproducir = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    prepararAnalizador();
    contexto.current?.resume();
    audio.play().catch(() => {});
  }, [prepararAnalizador]);

  const alternar = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !disponible) return;
    pausadaPorOtro.current = false;
    if (audio.paused) {
      localStorage.removeItem(CLAVE);
      reproducir();
    } else {
      localStorage.setItem(CLAVE, "apagada");
      audio.pause();
    }
  }, [disponible, reproducir]);

  useEffect(() => {
    if (localStorage.getItem(CLAVE) === "apagada") return;
    const empezar = (e: Event) => {
      if ((e.target as HTMLElement).closest?.("[data-musica-boton]")) return;
      quitar();
      if (audioRef.current?.paused) reproducir();
    };
    const quitar = () => {
      window.removeEventListener("pointerdown", empezar);
      window.removeEventListener("keydown", empezar);
    };
    window.addEventListener("pointerdown", empezar);
    window.addEventListener("keydown", empezar);
    return quitar;
  }, [reproducir]);

  useEffect(() => {
    const alSonarOtro = (e: Event) => {
      const audio = audioRef.current;
      if (!audio || e.target === audio) return;
      if (!audio.paused) {
        pausadaPorOtro.current = true;
        audio.pause();
      }
    };
    const alCallarOtro = (e: Event) => {
      const audio = audioRef.current;
      if (!audio || e.target === audio || !pausadaPorOtro.current) return;
      const otroSonando = [...document.querySelectorAll("audio, video")].some(
        (m) => m !== audio && !(m as HTMLMediaElement).paused
      );
      if (!otroSonando) {
        pausadaPorOtro.current = false;
        reproducir();
      }
    };
    document.addEventListener("play", alSonarOtro, true);
    document.addEventListener("pause", alCallarOtro, true);
    document.addEventListener("ended", alCallarOtro, true);
    return () => {
      document.removeEventListener("play", alSonarOtro, true);
      document.removeEventListener("pause", alCallarOtro, true);
      document.removeEventListener("ended", alCallarOtro, true);
    };
  }, [reproducir]);

  useEffect(() => {
    if (!sonando) {
      barras.current.forEach((c) => c.querySelectorAll("i").forEach((b) => (b.style.transform = "")));
      return;
    }
    const datos = new Uint8Array(32);
    let frame = 0;
    const dibujar = () => {
      const an = analizador.current;
      if (an) {
        an.getByteFrequencyData(datos);
        barras.current.forEach((contenedor) => {
          const lista = contenedor.querySelectorAll<HTMLElement>("i");
          lista.forEach((barra, i) => {
            const desde = Math.floor((i / lista.length) * 20);
            const hasta = Math.floor(((i + 1) / lista.length) * 20);
            let suma = 0;
            for (let k = desde; k < hasta; k++) suma += datos[k];
            const nivel = suma / Math.max(1, hasta - desde) / 255;
            barra.style.transform = `scaleY(${Math.max(0.12, Math.min(1, nivel * 1.15))})`;
          });
        });
      }
      frame = requestAnimationFrame(dibujar);
    };
    frame = requestAnimationFrame(dibujar);
    return () => cancelAnimationFrame(frame);
  }, [sonando]);

  const registrarBarras = useCallback((el: HTMLElement | null) => {
    if (el) barras.current.add(el);
  }, []);

  return (
    <Ctx.Provider value={{ sonando, disponible, alternar, registrarBarras }}>
      {children}
      <audio
        ref={(el) => {
          audioRef.current = el;
          if (el) el.volume = VOLUMEN;
        }}
        src={ARCHIVO}
        loop
        preload="auto"
        onPlay={() => setSonando(true)}
        onPause={() => setSonando(false)}
        onError={() => setDisponible(false)}
        hidden
      />
    </Ctx.Provider>
  );
}

function useMusica() {
  return useContext(Ctx);
}

export function EcualizadorMusica() {
  const musica = useMusica();
  return (
    <div
      ref={musica?.registrarBarras}
      className="ecualizador"
      data-sonando={musica?.sonando ?? false}
      aria-hidden="true"
    >
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}

export function BotonMusica({ flotante = false }: { flotante?: boolean }) {
  const musica = useMusica();
  if (!musica) return null; 
  const { sonando, disponible, alternar } = musica;
  const texto = !disponible
    ? "Sin música de fondo"
    : sonando
      ? "Pausar música"
      : "Poner música";

  return (
    <button
      type="button"
      data-musica-boton
      className={flotante ? "musica-boton musica-flotante" : "musica-boton"}
      onClick={alternar}
      disabled={!disponible}
      aria-pressed={sonando}
      aria-label={texto}
      title={disponible ? texto : "Pon tu canción en public/audio/fondo.mp3"}
    >
      <span className="musica-icono" aria-hidden="true">
        {sonando ? "❚❚" : "♪"}
      </span>
      {!flotante && <span>{texto}</span>}
    </button>
  );
}
