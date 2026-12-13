"use client";

import { useCallback, useEffect, useState } from "react";
import { tocarPiano } from "@/lib/sonido";

const NOMBRES = ["Do", "Do#", "Re", "Re#", "Mi", "Fa", "Fa#", "Sol", "Sol#", "La", "La#", "Si"];
const INICIO = 60; // Do central
const FIN = 84; // Do dos octavas arriba

// Teclas del computador que tocan cada nota
const TECLADO: Record<string, number> = {
  a: 60, w: 61, s: 62, e: 63, d: 64, f: 65, t: 66, g: 67, y: 68, h: 69, u: 70, j: 71,
  k: 72, o: 73, l: 74, p: 75, "ñ": 76,
};
const LETRA: Record<number, string> = Object.fromEntries(
  Object.entries(TECLADO).map(([letra, midi]) => [midi, letra.toUpperCase()])
);

const esNegra = (midi: number) => [1, 3, 6, 8, 10].includes(midi % 12);
const nombre = (midi: number) => `${NOMBRES[midi % 12]}${Math.floor(midi / 12) - 1}`;

const NOTAS = Array.from({ length: FIN - INICIO + 1 }, (_, i) => INICIO + i);
const BLANCAS = NOTAS.filter((m) => !esNegra(m));

export default function Piano() {
  const [activas, setActivas] = useState<number[]>([]);
  const [ultima, setUltima] = useState("—");

  const tocar = useCallback((midi: number) => {
    tocarPiano(midi);
    setUltima(nombre(midi));
    setActivas((a) => [...a, midi]);
    setTimeout(() => setActivas((a) => a.filter((m) => m !== midi)), 180);
  }, []);

  useEffect(() => {
    const alTecla = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const objetivo = e.target as HTMLElement;
      if (objetivo.closest("input, textarea, select")) return;
      const midi = TECLADO[e.key.toLowerCase()];
      if (midi !== undefined) tocar(midi);
    };
    window.addEventListener("keydown", alTecla);
    return () => window.removeEventListener("keydown", alTecla);
  }, [tocar]);

  // Tocar al pulsar, o al arrastrar con el botón presionado
  const eventos = (midi: number) => ({
    onPointerDown: (e: React.PointerEvent) => {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      tocar(midi);
    },
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.buttons === 1) tocar(midi);
    },
  });

  return (
    <div className="piano">
      <div className="piano-panel">
        <div className="piano-parlante" aria-hidden="true" />
        <div className="piano-centro">
          <span className="piano-marca">MELODÍA · TECLADO</span>
          <output className="piano-pantalla" aria-live="polite">
            {ultima}
          </output>
        </div>
        <div className="piano-parlante" aria-hidden="true" />
      </div>

      <div className="piano-teclas" role="group" aria-label="Teclas del piano">
        {BLANCAS.map((midi) => (
          <button
            key={midi}
            type="button"
            className={`tecla-blanca${activas.includes(midi) ? " activa" : ""}`}
            aria-label={nombre(midi)}
            {...eventos(midi)}
          >
            {LETRA[midi] && <span>{LETRA[midi]}</span>}
          </button>
        ))}
        {NOTAS.filter(esNegra).map((midi) => {
          // Va encima del borde entre la blanca anterior y la siguiente
          const indice = BLANCAS.indexOf(midi - 1) + 1;
          return (
            <button
              key={midi}
              type="button"
              className={`tecla-negra${activas.includes(midi) ? " activa" : ""}`}
              style={{ left: `${(indice / BLANCAS.length) * 100}%` }}
              aria-label={nombre(midi)}
              {...eventos(midi)}
            >
              {LETRA[midi] && <span>{LETRA[midi]}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
