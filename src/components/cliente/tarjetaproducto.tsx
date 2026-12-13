"use client";

import { useEffect, useRef, useState } from "react";
import type { Producto } from "@/data/productos";
import { formatearPrecio } from "@/lib/formato";
import { useCarrito } from "./carrito";
import ImagenProducto from "./ImagenProducto";

// Solo suena un instrumento a la vez
let sonandoAhora: HTMLAudioElement | null = null;

const ALTURAS = [35, 60, 45, 80, 55, 90, 40, 70, 50, 85, 45, 65, 35, 75, 55, 40];

function MiniOnda({ sonando }: { sonando: boolean }) {
  return (
    <span className="mini-onda" data-sonando={sonando} aria-hidden="true">
      {ALTURAS.map((h, i) => (
        <i
          key={i}
          style={
            { "--h": `${h}%`, "--d": `${(i % 6) * -0.15}s` } as React.CSSProperties
          }
        />
      ))}
    </span>
  );
}

export default function TarjetaProducto({ producto }: { producto: Producto }) {
  const { agregar } = useCarrito();
  const audioRef = useRef<HTMLAudioElement>(null);
  const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [errorAudio, setErrorAudio] = useState(false);
  const [agregado, setAgregado] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
      if (temporizador.current) clearTimeout(temporizador.current);
    };
  }, []);

  const alternarAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      if (sonandoAhora && sonandoAhora !== audio) sonandoAhora.pause();
      sonandoAhora = audio;
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  const alAgregar = () => {
    agregar(producto);
    setAgregado(true);
    if (temporizador.current) clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => setAgregado(false), 1500);
  };

  return (
    <article className="producto">
      <div className="producto-imagen">
        <ImagenProducto src={producto.imagen} alt={producto.nombre} />
      </div>

      <h3>{producto.nombre}</h3>
      <p className="precio">{formatearPrecio(producto.precio)}</p>
      <p className="producto-desc">{producto.descripcion}</p>

      <ul className="producto-caracteristicas">
        {producto.caracteristicas.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>

      {producto.audio && (
      <div className="producto-audio">
        <audio
          ref={audioRef}
          src={producto.audio}
          preload="none"
          onPlay={() => setReproduciendo(true)}
          onPause={() => setReproduciendo(false)}
          onEnded={() => setReproduciendo(false)}
          onError={() => setErrorAudio(true)}
        />
        <div className="producto-audio-fila">
          <button
            type="button"
            className="reproducir"
            onClick={alternarAudio}
            aria-label={
              reproduciendo
                ? `Pausar el sonido de ${producto.nombre}`
                : `Escuchar el sonido de ${producto.nombre}`
            }
          >
            {reproduciendo ? "" : "▶"}
          </button>
          <MiniOnda sonando={reproduciendo} />
        </div>
        <span className="producto-audio-estado">
          {errorAudio
            ? "Audio no disponible"
            : reproduciendo
              ? "Sonando…"
              : "Escuchar su sonido"}
        </span>
      </div>
      )}

      <button
        type="button"
        className="boton producto-comprar"
        onClick={alAgregar}
        aria-live="polite"
      >
        {agregado ? "Agregado" : "Agregar al carrito"}
      </button>
    </article>
  );
}