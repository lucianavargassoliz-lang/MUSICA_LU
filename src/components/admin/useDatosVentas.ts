"use client";

import { useCarrito, type Pedido } from "@/components/cliente/carrito";
import type { VentaMes } from "@/data/ventas";
const MESES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
export type FilaVenta = {
  id: string;
  fecha: string;
  cliente: string;
  producto: string;
  cantidad: number;
  total: number;
  estado: string;
  metodoPago: string;
  detallePago: string;
};
const fechaCorta = (iso: string) => {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${d.getFullYear()}`;
};
export const filaDePedido = (p: Pedido): FilaVenta => ({
  id: p.id,
  fecha: fechaCorta(p.fecha),
  cliente: p.cliente,
  producto: p.items.map((i) => i.nombre).join(", "),
  cantidad: p.items.reduce((s, i) => s + i.cantidad, 0),
  total: p.total,
  estado: p.estado,
  // Las compras viejas (antes de elegir método) no tienen este dato
  metodoPago: p.metodoPago ?? "—",
  detallePago: p.detallePago ?? "",
});
const claveMes = (d: Date) => d.getFullYear() * 12 + d.getMonth();
export function useDatosVentas() {
  const { pedidos } = useCarrito();
  const ahora = new Date();
  const claveActual = claveMes(ahora);
  const porMes = new Map<number, { mes: string; total: number; pedidos: number }>();
  pedidos.forEach((p) => {
    const f = new Date(p.fecha);
    const clave = claveMes(f);
    const sufijo =
      f.getFullYear() !== ahora.getFullYear()
        ? ` ${String(f.getFullYear()).slice(2)}`
        : "";
    const mes = porMes.get(clave) ?? {
      mes: MESES[f.getMonth()] + sufijo,
      total: 0,
      pedidos: 0,
    };
    mes.total += p.total;
    mes.pedidos += 1;
    porMes.set(clave, mes);
  });
  const ordenados = [...porMes.entries()].sort((a, b) => a[0] - b[0]);
  const meses: VentaMes[] = ordenados.map(([, m]) => ({ mes: m.mes, total: m.total }));
  const ventasMes = porMes.get(claveActual)?.total ?? 0;
  const ventasMesAnterior = porMes.get(claveActual - 1)?.total ?? 0;
  const pedidosMes = porMes.get(claveActual)?.pedidos ?? 0;
  const unidades = new Map<string, { nombre: string; unidades: number }>();
  pedidos.forEach((p) =>
    p.items.forEach((i) => {
      const actual = unidades.get(i.id);
      unidades.set(i.id, {
        nombre: i.nombre,
        unidades: (actual?.unidades ?? 0) + i.cantidad,
      });
    })
  );
  const top = [...unidades.entries()]
    .map(([productoId, v]) => ({ productoId, nombre: v.nombre, unidades: v.unidades }))
    .sort((a, b) => b.unidades - a.unidades)
    .slice(0, 5);
  const ultimas: FilaVenta[] = pedidos.map(filaDePedido).slice(0, 10);
  return {
    meses,
    ventasMes,
    ventasMesAnterior,
    pedidosMes,
    top,
    ultimas,
    totalPedidos: pedidos.length,
  };
}