"use client";

import { useEffect, useRef, useState } from "react";
import { formatearPrecio } from "@/lib/formato";

/* Reglas del cupón: suma de los dos dados -> % de descuento */
const PREMIOS: Record<number, number> = { 12: 70, 6: 30 };
const INTENTOS = 3;
const DURACION_TIRO = 1600; // ms (igual que la transición del CSS)

/* Rotación que deja cada cara mirando al frente.
   Caras: 1 frente, 6 atrás, 2 derecha, 5 izquierda, 3 arriba, 4 abajo */
const ORIENTACION: Record<number, { x: number; y: number }> = {
  1: { x: 0, y: 0 },
  2: { x: 0, y: -90 },
  3: { x: -90, y: 0 },
  4: { x: 90, y: 0 },
  5: { x: 0, y: 90 },
  6: { x: 0, y: 180 },
};

/* Puntos de cada cara en una cuadrícula de 3x3 (posiciones 0..8) */
const PUNTOS: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

const CARAS = [
  { valor: 1, clase: "cara-frente" },
  { valor: 6, clase: "cara-atras" },
  { valor: 2, clase: "cara-derecha" },
  { valor: 5, clase: "cara-izquierda" },
  { valor: 3, clase: "cara-arriba" },
  { valor: 4, clase: "cara-abajo" },
];

function tirarUno() {
  return Math.floor(Math.random() * 6) + 1;
}

function Dado({ valor, vueltas, extra }: { valor: number; vueltas: number; extra: number }) {
  const o = ORIENTACION[valor];
  // Cada tiro suma vueltas completas para que el dado siempre gire hacia adelante
  const x = o.x + vueltas * (720 + extra);
  const y = o.y + vueltas * (1080 - extra);
  return (
    <div className="dado" style={{ transform: `rotateX(${x}deg) rotateY(${y}deg)` }}>
      {CARAS.map((c) => (
        <div key={c.valor} className={`cara ${c.clase}`}>
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className={PUNTOS[c.valor].includes(i) ? "punto" : ""} />
          ))}
        </div>
      ))}
    </div>
  );
}

/* Cursor animado que persigue al mouse con una estela mientras se juega */
function CursorJuego({ tirando }: { tirando: boolean }) {
  const cursor = useRef<HTMLDivElement>(null);
  const estela = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const finoYMovimiento =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finoYMovimiento) return;

    const raton = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const puntos = Array.from({ length: 8 }, () => ({ ...raton }));
    const pos = { ...raton };
    let visible = false;
    let frame = 0;

    const mover = (e: PointerEvent) => {
      raton.x = e.clientX;
      raton.y = e.clientY;
      if (!visible) {
        visible = true;
        cursor.current?.classList.add("visible");
      }
    };

    const animar = () => {
      // El cursor se desplaza suavemente hacia el mouse (interpolación)
      pos.x += (raton.x - pos.x) * 0.25;
      pos.y += (raton.y - pos.y) * 0.25;
      if (cursor.current) {
        cursor.current.style.translate = `${pos.x}px ${pos.y}px`;
      }
      // Cada punto de la estela sigue al anterior
      let ax = pos.x;
      let ay = pos.y;
      puntos.forEach((p, i) => {
        p.x += (ax - p.x) * 0.35;
        p.y += (ay - p.y) * 0.35;
        const el = estela.current[i];
        if (el) el.style.translate = `${p.x}px ${p.y}px`;
        ax = p.x;
        ay = p.y;
      });
      frame = requestAnimationFrame(animar);
    };

    document.documentElement.classList.add("cursor-juego");
    window.addEventListener("pointermove", mover);
    frame = requestAnimationFrame(animar);
    return () => {
      document.documentElement.classList.remove("cursor-juego");
      window.removeEventListener("pointermove", mover);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="cursor-capa" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <span
          key={i}
          ref={(el) => {
            estela.current[i] = el;
          }}
          className="cursor-estela"
          style={{ "--i": i } as React.CSSProperties}
        />
      ))}
      <div ref={cursor} className={`cursor-dado${tirando ? " tirando" : ""}`}>
        <span>🎲</span>
      </div>
    </div>
  );
}

type Props = {
  total: number;
  onTerminar: (descuento: number) => void;
  onCancelar: () => void;
};

export default function JuegoCupon({ total, onTerminar, onCancelar }: Props) {
  const [fase, setFase] = useState<"oferta" | "juego">("oferta");
  const [valores, setValores] = useState<[number, number]>([1, 1]);
  const [vueltas, setVueltas] = useState(0);
  const [tirando, setTirando] = useState(false);
  const [intentos, setIntentos] = useState(INTENTOS);
  const [descuento, setDescuento] = useState<number | null>(null);
  const mesa = useRef<HTMLDivElement>(null);
  const primerBoton = useRef<HTMLButtonElement>(null);

  const terminado = descuento !== null && (descuento > 0 || intentos === 0);
  const suma = valores[0] + valores[1];

  useEffect(() => {
    primerBoton.current?.focus();
  }, [fase]);

  useEffect(() => {
    const alTecla = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !tirando) onCancelar();
    };
    document.addEventListener("keydown", alTecla);
    return () => document.removeEventListener("keydown", alTecla);
  }, [tirando, onCancelar]);

  const tirar = () => {
    if (tirando || terminado || intentos === 0) return;
    const nuevos: [number, number] = [tirarUno(), tirarUno()];
    setTirando(true);
    setDescuento(null);
    setValores(nuevos);
    setVueltas((v) => v + 1);
    setTimeout(() => {
      setTirando(false);
      setIntentos((n) => n - 1);
      setDescuento(PREMIOS[nuevos[0] + nuevos[1]] ?? 0);
    }, DURACION_TIRO);
  };

  // Los dados se inclinan siguiendo al mouse
  const inclinar = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    mesa.current?.style.setProperty("--incl-x", `${-20 - py * 40}deg`);
    mesa.current?.style.setProperty("--incl-y", `${25 + px * 60}deg`);
  };

  const enderezar = () => {
    mesa.current?.style.removeProperty("--incl-x");
    mesa.current?.style.removeProperty("--incl-y");
  };

  const final = Math.round(total * (1 - (descuento ?? 0) / 100));

  return (
    <div className="cupon-capa">
      {fase === "juego" && <CursorJuego tirando={tirando} />}

      <div
        className="cupon"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cupon-titulo"
      >
        <button
          type="button"
          className="carrito-cerrar cupon-cerrar"
          onClick={onCancelar}
          aria-label="Volver al carrito"
          disabled={tirando}
        >
          ✕
        </button>

        {fase === "oferta" ? (
          <div className="cupon-oferta">
            <div className="cupon-ticket" aria-hidden="true">
              <span>CUPÓN</span>
              <strong>hasta 70%</strong>
            </div>
            <h2 id="cupon-titulo">¡Tienes un cupón sorpresa!</h2>
            <p>
              Antes de pagar, lanza dos dados. Si suman <b>12</b> ganas un{" "}
              <b>70%</b> de descuento; si suman <b>6</b>, un <b>30%</b>. Tienes{" "}
              {INTENTOS} intentos.
            </p>
            <button
              ref={primerBoton}
              type="button"
              className="boton"
              onClick={() => setFase("juego")}
            >
              🎲 Obtener cupón
            </button>
            <button type="button" className="carrito-vaciar" onClick={() => onTerminar(0)}>
              No, gracias. Pagar {formatearPrecio(total)}
            </button>
          </div>
        ) : (
          <div className="cupon-juego">
            <h2 id="cupon-titulo">Lanza los dados</h2>
            <p className="cupon-reglas">
              12 → <b>70%</b> · 6 → <b>30%</b> · Intentos: <b>{intentos}</b>
            </p>

            <div
              ref={mesa}
              className={`dados-mesa${tirando ? " tirando" : ""}`}
              onPointerMove={inclinar}
              onPointerLeave={enderezar}
              onClick={tirar}
              role="button"
              tabIndex={-1}
              aria-label="Lanzar los dados"
            >
              <div className="dado-escena">
                <Dado valor={valores[0]} vueltas={vueltas} extra={0} />
              </div>
              <div className="dado-escena">
                <Dado valor={valores[1]} vueltas={vueltas} extra={360} />
              </div>
            </div>

            <p className="cupon-resultado" role="status" aria-live="polite">
              {tirando
                ? "Rodando…"
                : descuento === null
                  ? "Haz clic en los dados o en el botón."
                  : descuento > 0
                    ? `¡Sacaste ${suma}! Ganaste ${descuento}% de descuento 🎉`
                    : intentos > 0
                      ? `Sacaste ${suma}. ¡Sigue intentando!`
                      : `Sacaste ${suma}. Esta vez no hubo suerte.`}
            </p>

            {descuento !== null && descuento > 0 && !tirando && (
              <p className="cupon-precio">
                <s>{formatearPrecio(total)}</s> <strong>{formatearPrecio(final)}</strong>
              </p>
            )}

            {terminado ? (
              <button
                ref={primerBoton}
                type="button"
                className="boton"
                onClick={() => onTerminar(descuento ?? 0)}
              >
                Pagar {formatearPrecio(final)}
              </button>
            ) : (
              <button
                ref={primerBoton}
                type="button"
                className="boton"
                onClick={tirar}
                disabled={tirando}
              >
                {tirando ? "Rodando…" : "Lanzar dados"}
              </button>
            )}

            {!terminado && !tirando && (
              <button type="button" className="carrito-vaciar" onClick={() => onTerminar(0)}>
                Dejar de jugar y pagar {formatearPrecio(total)}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
