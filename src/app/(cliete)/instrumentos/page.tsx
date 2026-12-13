import type { Metadata } from "next";
import Piano from "@/components/cliente/Piano";

export const metadata: Metadata = { title: "Instrumentos | MELODÍA" };

export default function InstrumentosPage() {
  return (
    <>
      <h1 className="titulo-pagina">PIANO ELECTRICO</h1>
      <p className="subtitulo-pagina">TOCA EL PIANO</p>

      <section className="instrumento" aria-labelledby="titulo-piano">
        <h2 id="titulo-piano" className="instrumento-titulo">Piano</h2>
        <Piano />
        <p className="instrumento-ayuda">
        </p>
      </section>
    </>
  );
}
