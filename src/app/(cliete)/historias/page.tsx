import type { Metadata } from "next";
import TarjetaArtista from "@/components/cliente/TarjetaArtista";
import { ARTISTAS } from "@/data/artistas";
import { CANCIONES } from "@/data/canciones";

export const metadata: Metadata = { title: "Historias | MELODÍA" };

export default function HistoriasPage() {
  return (
    <>
      <h1 className="titulo-pagina">HISTORIAS</h1>
      <p className="subtitulo-pagina">
        CONOCE LA HISTORIA DETRÁS DE CADA ARTISTA 
      </p>

      <div className="historias-rejilla">
        {ARTISTAS.map((a) => (
          <TarjetaArtista
            key={a.slug}
            artista={a}
            exitos={CANCIONES.filter((c) => c.artistaSlug === a.slug).map(
              (c) => c.titulo
            )}
          />
        ))}
      </div>
    </>
  );
}