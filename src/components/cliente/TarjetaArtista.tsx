"use client";

import { useState } from "react";
import type { Artista } from "@/data/artistas";

type Props = {
  artista: Artista;
  exitos: string[]; // títulos de sus canciones
};

// Tarjeta que gira: delante el artista, detrás su historia.
// Con mouse gira al pasar el cursor; en pantallas táctiles, al tocarla.
export default function TarjetaArtista({ artista, exitos }: Props) {
  const [volteada, setVolteada] = useState(false);

  const estilo = {
    "--c1": artista.colores[0],
    "--c2": artista.colores[1],
    // Usa el archivo de "imagen" (o <slug>.jpg si no hay). encodeURIComponent
    // permite nombres con espacios, como "ed sherean.jpg".
    "--foto": `url("/artistas/${encodeURIComponent(artista.imagen || `${artista.slug}.jpg`)}")`,
  } as React.CSSProperties;

  // Con mouse no hace falta hacer clic: el giro lo hace el cursor
  const alTocar = () => {
    if (window.matchMedia("(hover: hover)").matches) return;
    setVolteada((v) => !v);
  };

  return (
    <article
      className="flip-card"
      data-volteada={volteada}

      style={estilo}
      tabIndex={0}
      role="group"
      aria-label={`Tarjeta de ${artista.nombre}`}
      onClick={alTocar}
    >
      <div className="flip-inner">
        <div className="flip-cara flip-frente">
          <span className="flip-nota" aria-hidden="true">
            ♪
          </span>
          <div className="flip-titulo">
            <h2>{artista.nombre}</h2>
            <p>
              {artista.genero} · {artista.origen}
            </p>
          </div>
          <span className="flip-pista">
            <span className="flip-pista-toque">LISTO PARA VER COMO COMENZO CADA UNO</span>
          </span>
        </div>

        <div className="flip-cara flip-dorso">
          <h2>{artista.nombre}</h2>
          <p className="flip-datos">
            {artista.origen} · Primer álbum: {artista.primerAlbum}
          </p>
          <p className="flip-historia">{artista.historia}</p>
          <p className="flip-exitos">
            <strong>Éxitos:</strong> {exitos.join(", ")}
          </p>
        </div>
      </div>
    </article>
  );
}