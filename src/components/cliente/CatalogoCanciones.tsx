"use client";

import { useState } from "react";
import { ARTISTAS } from "@/data/artistas";
import { CANCIONES } from "@/data/canciones";
import TarjetaCancion from "./TarjetaCancion";

export default function CatalogoCanciones() {
  const [filtro, setFiltro] = useState("todos");

  const lista =
    filtro === "todos"
      ? CANCIONES
      : CANCIONES.filter((c) => c.artistaSlug === filtro);

  return (
    <>
      <div className="filtros" role="group" aria-label="Filtrar por artista">
        <button
          type="button"
          onClick={() => setFiltro("todos")}
          aria-pressed={filtro === "todos"}
        >
          Todos
        </button>
        {ARTISTAS.map((a) => (
          <button
            key={a.slug}
            type="button"
            onClick={() => setFiltro(a.slug)}
            aria-pressed={filtro === a.slug}
          >
            {a.nombre}
          </button>
        ))}
      </div>

      <div className="canciones-grid">
        {lista.map((c) => {
          const artista = ARTISTAS.find((a) => a.slug === c.artistaSlug);
          if (!artista) return null;
          const codigo = `#${String(CANCIONES.indexOf(c) + 1).padStart(3, "0")}`;
          return (
            <TarjetaCancion key={c.id} cancion={c} artista={artista} codigo={codigo} />
          );
        })}
      </div>
    </>
  );
}