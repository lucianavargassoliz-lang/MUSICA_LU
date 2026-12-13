import { OFERTAS_IDS, PRODUCTOS } from "@/data/productos";
import HeroInicio from "@/components/cliente/HeroInicio";
import TarjetaProducto from "@/components/cliente/tarjetaproducto";

// Las ofertas del día salen de data/productos.ts (cambia OFERTAS_IDS para elegir otras)
const OFERTAS = OFERTAS_IDS.map((id) => PRODUCTOS.find((p) => p.id === id)).filter(
  (p) => p !== undefined
);

export default function InicioPage() {
  return (
    <>
      <HeroInicio />

      <section aria-labelledby="ofertas" className="ofertas-dia">
        <h2 id="ofertas" className="titulo-seccion">
          Ofertas del día
        </h2>

        {/* Mismas tarjetas que el Catálogo, con botón para agregar al carrito */}
        <div className="catalogo-rejilla">
          {OFERTAS.map((p) => (
            <TarjetaProducto key={p.id} producto={p} />
          ))}
        </div>
      </section>
    </>
  );
}
