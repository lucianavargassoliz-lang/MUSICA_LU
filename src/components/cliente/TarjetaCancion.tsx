"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Artista } from "@/data/artistas";
import type { Cancion } from "@/data/canciones";
import { formatearPrecio } from "@/lib/formato";
import { useCarrito } from "./carrito";

// Solo suena una canción a la vez
let sonandoAhora: HTMLAudioElement | null = null;

const formatoTiempo = (segundos: number) =>
  `${Math.floor(segundos / 60)}:${String(Math.floor(segundos % 60)).padStart(2, "0")}`;

type Props = {
  cancion: Cancion;
  artista: Artista;
  codigo: string; // por ejemplo "#001"
};

const rutaAudio = (c: Cancion) =>
  `/audio/canciones/${encodeURIComponent(c.audio ?? `${c.id}.mp3`)}`;

export default function TarjetaCancion({ cancion, artista, codigo }: Props) {
  const { agregar } = useCarrito();
  const audioRef = useRef<HTMLAudioElement>(null);
  const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [duracion, setDuracion] = useState("");
  const [errorAudio, setErrorAudio] = useState(false);
  const [agregada, setAgregada] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    // Si el archivo no existe, el error pudo ocurrir antes de cargar React
    if (audio?.error) setErrorAudio(true);
    return () => {
      audio?.pause();
      if (temporizador.current) clearTimeout(temporizador.current);
    };
  }, []);

  const alReproducir = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (sonandoAhora && sonandoAhora !== audio) sonandoAhora.pause();
    sonandoAhora = audio;
  };

  const alComprar = () => {
    agregar({
      id: `cancion-${cancion.id}`,
      nombre: `${cancion.titulo} — ${artista.nombre}`,
      precio: cancion.precio,
      imagen: cancion.imagen,
    });
    setAgregada(true);
    if (temporizador.current) clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => setAgregada(false), 1500);
  };

  // Portada: primero la imagen de la canción (campo "imagen" en canciones.ts).
  // Si ese archivo no existe, se ve la foto del artista (public/artistas).
  const fotoArtista = `/artistas/${encodeURIComponent(artista.imagen || `${artista.slug}.jpg`)}`;
  const estilo = {
    "--c1": artista.colores[0],
    "--c2": artista.colores[1],
    "--portada": `url("${cancion.imagen}"), url("${fotoArtista}")`,
  } as React.CSSProperties;

  return (
    <article className="cancion-card" style={estilo}>
      <div className="cancion-portada" aria-hidden="true">
        <span>♪</span>
      </div>

      <h2 className="cancion-titulo">{cancion.titulo}</h2>
      <p className="cancion-artista">{artista.nombre}</p>
      <p className="cancion-precio">{formatearPrecio(cancion.precio)}</p>
      <p className="cancion-dato">
        {cancion.anio}
        {duracion && ` · ${duracion} min`}
      </p>
      <p className="cancion-dato">Código: {codigo}</p>

      <div className="cancion-audio">
        {errorAudio ? (
          <p className="cancion-dato">Audio no disponible</p>
        ) : (
          <audio
            ref={audioRef}
            controls
            preload="metadata"
            src={rutaAudio(cancion)}
            aria-label={`Escuchar ${cancion.titulo}`}
            onPlay={alReproducir}
            onError={() => setErrorAudio(true)}
            onLoadedMetadata={(e) => {
              const d = e.currentTarget.duration;
              if (Number.isFinite(d)) setDuracion(formatoTiempo(d));
            }}
          />
        )}
      </div>

      <button
        type="button"
        className="boton cancion-comprar"
        onClick={alComprar}
        aria-live="polite"
      >
        {agregada ? "Agregada " : "DESCARGAR CANCIÓN"}
      </button>

      <Link href="/historias" className="cancion-historia">
        Ver historia de {artista.nombre}
      </Link>
    </article>
  );
}
