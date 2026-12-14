import { OFERTAS_IDS } from "@/data/productos";
import { leerProductos } from "@/lib/db";
import HeroInicio from "@/components/cliente/HeroInicio";
import TarjetaProducto from "@/components/cliente/tarjetaproducto";

// Se lee el db.json en cada visita, así los cambios se ven al recargar
export const dynamic = "force-dynamic";

export default async function InicioPage() {
  const productos = await leerProductos();

  // Las ofertas del día (cambia OFERTAS_IDS en data/productos.ts para elegir otras)
  const ofertas = OFERTAS_IDS.map((id) => productos.find((p) => p.id === id)).filter(
    (p) => p !== undefined
  );

  return (
    <>
      <HeroInicio />

      <section aria-labelledby="ofertas" className="ofertas-dia">
        <h2 id="ofertas" className="titulo-seccion">
          Ofertas del día
        </h2>

        {/* Mismas tarjetas que el Catálogo, con botón para agregar al carrito */}
        <div className="catalogo-rejilla">
          {ofertas.map((p) => (
            <TarjetaProducto key={p.id} producto={p} />
          ))}
        </div>
      </section>
    </>
  );
}
