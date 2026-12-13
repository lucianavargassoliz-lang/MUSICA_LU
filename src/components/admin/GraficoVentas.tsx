import type { VentaMes } from "@/data/ventas";
import { formatearPrecio } from "@/lib/formato";

const ANCHO = 480;
const ALTO_MAX = 150;
const BASE = 180;
const MARGEN = 10;

export default function GraficoVentas({ datos }: { datos: VentaMes[] }) {
  const max = Math.max(...datos.map((d) => d.total));
  const hueco = (ANCHO - MARGEN * 2) / datos.length;
  const anchoBarra = 44;

  const resumen = datos
    .map((d) => `${d.mes}: ${formatearPrecio(d.total)}`)
    .join(", ");

  return (
    <svg
      className="grafico"
      viewBox={`0 0 ${ANCHO} 215`}
      role="img"
      aria-label={`Ventas por mes. ${resumen}`}
    >
      <defs>
        <linearGradient id="grad-barras" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#e8479a" />
          <stop offset="1" stopColor="#2a7fe0" />
        </linearGradient>
      </defs>

      <line
        x1={MARGEN}
        x2={ANCHO - MARGEN}
        y1={BASE}
        y2={BASE}
        stroke="currentColor"
        strokeOpacity="0.3"
      />

      {datos.map((d, i) => {
        const alto = (d.total / max) * ALTO_MAX;
        const x = MARGEN + i * hueco + (hueco - anchoBarra) / 2;
        return (
          <g key={d.mes}>
            <rect
              x={x}
              y={BASE - alto}
              width={anchoBarra}
              height={alto}
              rx="6"
              fill="url(#grad-barras)"
            />
            <text
              className="valor"
              x={x + anchoBarra / 2}
              y={BASE - alto - 8}
              textAnchor="middle"
            >
              {(d.total / 1000).toLocaleString("es", { maximumFractionDigits: 1 })} mil
            </text>
            <text x={x + anchoBarra / 2} y={BASE + 20} textAnchor="middle">
              {d.mes}
            </text>
          </g>
        );
      })}
    </svg>
  );
}