import type { Metadata } from "next";
import CatalogoCanciones from "@/components/cliente/CatalogoCanciones";

export const metadata: Metadata = { title: "Canciones | MELODÍA" };

export default function CancionesPage() {
  return (
    <>
      <h1 className="titulo-pagina">CANCIONES</h1>
      <p className="subtitulo-pagina">
        ESCUCHA UN ALBUN Y CANCIONES DE TUS ARTISTAS FAVORITOS, Y DESCUBRE NUEVAS CANCIONES QUE AUN NO SALIERON
      </p>
      <CatalogoCanciones />
    </>
  );
}