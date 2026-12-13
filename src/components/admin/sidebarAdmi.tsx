"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NOMBRE_MARCA } from "@/components/cliente/enlaces";
import { useSesion } from "@/components/cliente/sesion";
import SelectorTema from "@/components/cliente/selectortema";

const ENLACES_ADMIN = [
  { href: "/admin", texto: "Dashboard", listo: true },
  { href: "/admin/productos", texto: "Productos", listo: false },
  { href: "/admin/canciones", texto: "Canciones", listo: false },
  { href: "/admin/ventas", texto: "Ventas", listo: false },
];

export default function SidebarAdmi() {
  const ruta = usePathname();
  const { usuario, cerrarSesion } = useSesion();

  return (
    <aside className="admin-menu" aria-label="Menú de administración">
      <div className="admin-marca">
        <p className="logo">{NOMBRE_MARCA}</p>
        <p>Administración</p>
      </div>

      <ul className="menu-lista">
        {ENLACES_ADMIN.map((e) => (
          <li key={e.href}>
            {e.listo ? (
              <Link
                href={e.href}
                aria-current={ruta === e.href ? "page" : undefined}
              >
                {e.texto}
              </Link>
            ) : (
              <span className="admin-pronto" aria-disabled="true">
                {e.texto} <small>pronto</small>
              </span>
            )}
          </li>
        ))}
      </ul>

      <div className="admin-pie">
        {usuario && <p className="admin-usuario">{usuario.nombre}</p>}
        <Link href="/" className="boton boton-borde">
          Ir a la tienda
        </Link>
        <button type="button" className="boton" onClick={cerrarSesion}>
          Salir
        </button>
        <SelectorTema />
      </div>
    </aside>
  );
}