import type { Metadata } from "next";
import Catalogo from "@/components/cliente/catalogo";
import { leerProductos } from "@/lib/db";

export const metadata: Metadata = { title: "Catálogo | MELODÍA" };

// Se lee el db.json en cada visita, así los cambios se ven al recargar
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ q?: string | string[] }> };

export default async function CatalogoPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const busqueda = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";
  const productos = await leerProductos();

  return (
    <>
      <h1 className="titulo-pagina">Catálogo</h1>
      <p className="subtitulo-pagina">
        ESCUCHA CADA INSTRUMENTO, MIRA SUS CARACTERÍSTICAS Y AGRÉGALO A TU
        CARRITO LA MUSICA EMPIEZA AQUI
      </p>
      {/* key: al cambiar la búsqueda, el filtro de categoría vuelve a "Todos" */}
      <Catalogo key={busqueda} busqueda={busqueda} productos={productos} />
    </>
  );
}
