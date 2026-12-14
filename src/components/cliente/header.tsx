"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ENLACES, NOMBRE_MARCA } from "./enlaces";
import { useCarrito } from "./carrito";
import { useSesion } from "./sesion";
import SelectorTema from "./selectortema";
import CalificarSalida from "./CalificarSalida";
const UMBRAL = 80;

export default function Header() {
  const ruta = usePathname();
  const { cantidadTotal, abrir } = useCarrito();
  const { usuario, listo, cerrarSesion } = useSesion();
  const [visible, setVisible] = useState(true);
  const [calificando, setCalificando] = useState(false);

  // El cliente califica la página antes de salir; el admin sale directo
  const alSalir = () => {
    if (usuario?.rol === "cliente") setCalificando(true);
    else cerrarSesion();
  };
  const ultimo = useRef(0);

  useEffect(() => {
    // Se esconde al bajar y se desliza hacia abajo al subir
    const alScroll = () => {
      const y = window.scrollY;
      setVisible(y < UMBRAL || y < ultimo.current);
      ultimo.current = y;
    };
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  return (
    <header className="header" data-visible={visible}>
      <Link href="/" className="logo-header">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/artistas/logo.png"
          alt={NOMBRE_MARCA}
          style={{ height: "52px", width: "auto", display: "block" }}
        />
      </Link>


      <nav className="nav" aria-label="Principal">
        {ENLACES.map((e) => (
          <Link
            key={e.href}
            href={e.href}
            aria-current={ruta === e.href ? "page" : undefined}
          >
            {e.texto}
          </Link>
        ))}
      </nav>

      <div className="header-acciones">
        {/* En celular el pie del menú no se ve: el tema se cambia desde aquí */}
        <div className="tema-movil">
          <SelectorTema />
        </div>
        <button
          type="button"
          className="carrito-boton"
          onClick={abrir}
          aria-label={`Abrir carrito, ${cantidadTotal} ${
            cantidadTotal === 1 ? "producto" : "productos"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="20" r="1.4" />
            <circle cx="18" cy="20" r="1.4" />
            <path d="M2.5 3.5h3l2.4 11.2a1.6 1.6 0 0 0 1.6 1.3h8.1a1.6 1.6 0 0 0 1.6-1.2L21 8H6.2" />
          </svg>
          {cantidadTotal > 0 && (
            <span className="carrito-contador" aria-hidden="true">
              {cantidadTotal}
            </span>
          )}
        </button>

        {listo &&
          (usuario ? (
            <>
              {usuario.rol === "admin" && (
                <Link href="/admin" className="boton">
                  Administración
                </Link>
              )}
              <span className="header-usuario">{usuario.nombre}</span>
              <button
                type="button"
                className="boton boton-borde"
                onClick={alSalir}
              >
                Salir
              </button>
              <CalificarSalida
                abierta={calificando}
                usuario={usuario.usuario}
                nombreInicial={usuario.nombre}
                alCancelar={() => setCalificando(false)}
                alTerminar={() => {
                  setCalificando(false);
                  cerrarSesion();
                }}
              />
            </>
          ) : (
            <>
              <Link href="/login?rol=admin" className="boton boton-borde">
                Admin
              </Link>
              <Link href="/login?rol=cliente" className="boton">
                Cliente
              </Link>
            </>
          ))}
      </div>
    </header>
  );
}