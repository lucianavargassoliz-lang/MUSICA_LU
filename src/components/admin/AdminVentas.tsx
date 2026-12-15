"use client";

import { useState } from "react";
import BorrarConfirmar from "./BorrarConfirmar";
import { useCarrito } from "@/components/cliente/carrito";
import { formatearPrecio } from "@/lib/formato";

const FILTROS = ["Todas", "Tarjeta", "QR"] as const;
type Filtro = (typeof FILTROS)[number];

// Todas las compras guardadas en db.json, con el método de pago de cada una
export default function AdminVentas() {
  const { pedidos, eliminarPedido } = useCarrito();
  const [filtro, setFiltro] = useState<Filtro>("Todas");

  const lista = filtro === "Todas" ? pedidos : pedidos.filter((p) => p.metodoPago === filtro);

  const resumen = (metodo: "Tarjeta" | "QR") => {
    const de = pedidos.filter((p) => p.metodoPago === metodo);
    return { cantidad: de.length, total: de.reduce((s, p) => s + p.total, 0) };
  };
  const tarjeta = resumen("Tarjeta");
  const qr = resumen("QR");
  const totalGeneral = pedidos.reduce((s, p) => s + p.total, 0);

  const metricas = [
    { titulo: "Total vendido", valor: formatearPrecio(totalGeneral), detalle: `${pedidos.length} compras` },
    { titulo: "Pagado con tarjeta", valor: formatearPrecio(tarjeta.total), detalle: `${tarjeta.cantidad} compras` },
    { titulo: "Pagado con QR", valor: formatearPrecio(qr.total), detalle: `${qr.cantidad} compras` },
  ];

  return (
    <>
      <h1 className="titulo-pagina">VENTAS</h1>
      <p className="subtitulo-pagina">
        Cada compra hecha en la tienda, con su método de pago (guardadas en db.json).
      </p>

      <div className="metricas">
        {metricas.map((m) => (
          <article key={m.titulo} className="metrica">
            <p className="metrica-titulo">{m.titulo}</p>
            <p className="metrica-valor">{m.valor}</p>
            <p className="metrica-detalle">{m.detalle}</p>
          </article>
        ))}
      </div>

      <section className="panel" aria-labelledby="t-compras">
        <div className="panel-cabecera">
          <h2 id="t-compras">Compras ({lista.length})</h2>
          <div className="ventas-filtros" role="group" aria-label="Filtrar por método de pago">
            {FILTROS.map((f) => (
              <button
                key={f}
                type="button"
                className="boton boton-borde"
                aria-pressed={filtro === f}
                onClick={() => setFiltro(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {lista.length > 0 ? (
          <div className="tabla-envoltorio">
            <table>
              <thead>
                <tr>
                  <th>PEDIDO</th>
                  <th>FECHA</th>
                  <th>CLIENTE</th>
                  <th>PRODUCTOS</th>
                  <th className="num">DESC.</th>
                  <th className="num">TOTAL</th>
                  <th>PAGO</th>
                  <th>ESTADO</th>
                  <th>ACCIONES</th>
                </tr>
              </thead>
              <tbody>
                {lista.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>
                      {new Date(p.fecha).toLocaleString("es", {
                        dateStyle: "short",
                        timeStyle: "short",
                      })}
                    </td>
                    <td>{p.cliente}</td>
                    <td>
                      <ul className="venta-detalle">
                        {p.items.map((i) => (
                          <li key={i.id}>
                            {i.cantidad} × {i.nombre}
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="num">{p.descuento ? `${p.descuento}%` : "—"}</td>
                    <td className="num">{formatearPrecio(p.total)}</td>
                    <td className="metodo-pago">
                      {p.metodoPago ?? "—"}
                      {p.detallePago && <small>{p.detallePago}</small>}
                    </td>
                    <td>
                      <span className={`estado estado-${p.estado.toLowerCase()}`}>{p.estado}</span>
                    </td>
                    <td>
                      <BorrarConfirmar
                        etiqueta="Borrar"
                        descripcion={`Borrar el pedido ${p.id}`}
                        onConfirmar={() => eliminarPedido(p.id)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="vacio">
            {pedidos.length === 0
              ? "Cuando un cliente finalice una compra, aparecerá aquí."
              : "No hay compras con ese método de pago."}
          </p>
        )}
      </section>
    </>
  );
}
