import { PRODUCTOS } from "@/data/productos";
import { formatearPrecio } from "@/lib/formato";

type Props = {
  ventasMes: number;
  ventasMesAnterior: number;
  pedidosMes: number;
};

export default function MetricasCards({
  ventasMes,
  ventasMesAnterior,
  pedidosMes,
}: Props) {
  const ticket = pedidosMes > 0 ? Math.round(ventasMes / pedidosMes) : 0;

  const metricas = [
    {
      titulo: "Ventas del mes",
      valor: formatearPrecio(ventasMes),
      detalle: `Mes anterior: ${formatearPrecio(ventasMesAnterior)}`,
    },
    {
      titulo: "Pedidos del mes",
      valor: String(pedidosMes),
      detalle: "Compras hechas en la tienda",
    },
    {
      titulo: "Ticket promedio",
      valor: formatearPrecio(ticket),
      detalle: "Venta promedio por pedido",
    },
    {
      titulo: "Productos en catálogo",
      valor: String(PRODUCTOS.length),
      detalle: "Instrumentos a la venta",
    },
  ];

  return (
    <div className="metricas">
      {metricas.map((m) => (
        <article key={m.titulo} className="metrica">
          <p className="metrica-titulo">{m.titulo}</p>
          <p className="metrica-valor">{m.valor}</p>
          <p className="metrica-detalle">{m.detalle}</p>
        </article>
      ))}
    </div>
  );
}