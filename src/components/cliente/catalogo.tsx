"use client";

import { useState } from "react";
import Link from "next/link";
import { CATEGORIAS, type Producto } from "@/data/productos";
import TarjetaProducto from "./tarjetaproducto";

type Filtro = "Todos" | (typeof CATEGORIAS)[number];

const normalizar = (t: string) =>
  t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();

function coincide(p: Producto, busqueda: string) {
  const texto = normalizar(
    [p.nombre, p.categoria, p.descripcion, ...p.caracteristicas].join(" ")
  );
  // Cada palabra buscada tiene que aparecer en algún lado
  return normalizar(busqueda)
    .split(/\s+/)
    .every((palabra) => texto.includes(palabra));
}

// Los productos llegan desde la página, que los lee del db.json
type Props = { busqueda?: string; productos: Producto[] };

export default function Catalogo({ busqueda = "", productos }: Props) {
  const [filtro, setFiltro] = useState<Filtro>("Todos");

  const lista = productos.filter(
    (p) =>
      (filtro === "Todos" || p.categoria === filtro) &&
      (!busqueda || coincide(p, busqueda))
  );

  return (
    <>
      {busqueda && (
        <p className="catalogo-busqueda" role="status">
          {lista.length === 1 ? "1 resultado" : `${lista.length} resultados`} para{" "}
          <strong>«{busqueda}»</strong> · <Link href="/catalogo">Ver todo el catálogo</Link>
        </p>
      )}

      <div className="filtros" role="group" aria-label="Filtrar por categoría">
        {(["Todos", ...CATEGORIAS] as Filtro[]).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFiltro(c)}
            aria-pressed={filtro === c}
          >
            {c}
          </button>
        ))}
      </div>

      {lista.length === 0 ? (
        <p className="catalogo-vacio">
          No encontramos productos con esa búsqueda. Prueba con otra palabra, como
          «guitarra» o «zampoña».
        </p>
      ) : (
        <div className="catalogo-rejilla">
          {lista.map((p) => (
            <TarjetaProducto key={p.id} producto={p} />
          ))}
        </div>
      )}
    </>
  );
}
