"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ENLACES } from "./enlaces";
import SelectorTema from "./selectortema";
import { BotonMusica, EcualizadorMusica } from "./MusicaFondo";

export default function MenuDesplegable() {
  const [abierto, setAbierto] = useState(true);
  const ruta = usePathname();
  const lista = useRef<HTMLUListElement>(null);

  // En celular el menú es una tira horizontal: muestra el botón de la página actual
  useEffect(() => {
    const ul = lista.current;
    const activo = ul?.querySelector<HTMLElement>("[aria-current=\"page\"]");
    if (!ul || !activo || ul.scrollWidth <= ul.clientWidth) return;
    ul.scrollTo({
      left: activo.offsetLeft - (ul.clientWidth - activo.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [ruta]);

  return (
    <aside className="menu" data-abierto={abierto} aria-label="Menú lateral">
      <button
        type="button"
        className="menu-toggle"
        onClick={() => setAbierto(!abierto)}
        aria-expanded={abierto}
        aria-controls="menu-lista"
      >
        <span className="menu-etiqueta">Menú</span>
        <span aria-hidden="true">{abierto ? "‹" : "›"}</span>
      </button>

      <ul id="menu-lista" className="menu-lista" ref={lista}>
        {ENLACES.map((e) => (
          <li key={e.href}>
            <Link
              href={e.href}
              aria-current={ruta === e.href ? "page" : undefined}
            >
              {e.texto}
            </Link>
          </li>
        ))}
      </ul>

      <div className="menu-pie">
        <EcualizadorMusica />
        <BotonMusica />
        <div className="menu-pie-fila">
          <span>ES HORA DE CREAR</span>
          <SelectorTema />
        </div>
      </div>
    </aside>
  );
}