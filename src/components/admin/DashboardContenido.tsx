"use client";

import Link from "next/link";
import MetricasCards from "./MetricasCards";
import GraficoVentas from "./GraficoVentas";
import BorrarConfirmar from "./BorrarConfirmar";
import PanelCalificaciones from "./PanelCalificaciones";
import { useDatosVentas } from "./useDatosVentas";
import { useCarrito } from "@/components/cliente/carrito";
import { formatearPrecio } from "@/lib/formato";

export default function DashboardContenido() {
  const d = useDatosVentas();
  const { eliminarPedido, vaciarPedidos } = useCarrito();
  const maximo = d.top[0]?.unidades ?? 1;

  return (
    <>
      <h1 className="titulo-pagina">ADMINISTRACIÓN</h1>
      <p className="subtitulo-pagina">
        Resumen e informes de las compras hechas en la página
        {d.totalPedidos > 0
          ? ` (${d.totalPedidos} ${d.totalPedidos === 1 ? "compra" : "compras"} guardadas en db.json).`
          : ". Todavía no hay compras."}
      </p>

      <div className="admin-acciones">
        <Link href="/admin/productos" className="boton">
          + Agregar productos
        </Link>
        <Link href="/admin/ventas" className="boton boton-borde">
          Ver todas las compras
        </Link>
      </div>

      <MetricasCards
        ventasMes={d.ventasMes}
        ventasMesAnterior={d.ventasMesAnterior}
        pedidosMes={d.pedidosMes}
      />

      <div className="admin-rejilla">
        <section className="panel" aria-labelledby="t-ventas">
          <h2 id="t-ventas">Ventas por mes</h2>
          {d.meses.length > 0 ? (
            <GraficoVentas datos={d.meses} />
          ) : (
            <p className="vacio">Todavía no se reealizaron ventas en el dia</p>
          )}
        </section>

        <section className="panel" aria-labelledby="t-top">
          <h2 id="t-top">Más vendidos</h2>
          {d.top.length > 0 ? (
            <ol className="top-lista">
              {d.top.map((t) => (
                <li key={t.productoId}>
                  <div className="top-fila">
                    <span>{t.nombre}</span>
                    <strong>{t.unidades} uds.</strong>
                  </div>
                  <div className="top-barra">
                    <i
                      style={
                        { "--w": `${(t.unidades / maximo) * 100}%` } as React.CSSProperties
                      }
                    />
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p className="vacio">Aún no se vendió ningún producto.</p>
          )}
        </section>
      </div>

      <PanelCalificaciones />

      <section className="panel" aria-labelledby="t-ultimas">
        <div className="panel-cabecera">
          <h2 id="t-ultimas">Últimas ventas</h2>
          {d.totalPedidos > 0 && (
            <BorrarConfirmar
              etiqueta="Borrar todas las compras"
              descripcion="Borrar todas las compras hechas en la tienda"
              onConfirmar={vaciarPedidos}
            />
          )}
        </div>

        {d.ultimas.length > 0 ? (
          <div className="tabla-envoltorio">
            <table>
              <thead>
                <tr>
                  <th>PEDIDO</th>
                  <th>FECHA</th>
                  <th>CLIENTE</th>
                  <th>PRODUCTO</th>
                  <th className="num">CANT.</th>
                  <th className="num">TOTAL</th>
                  <th>PAGO</th>
                  <th>ESTADO</th>
                  <th>ACCIONES</th>
                </tr>
              </thead>
              <tbody>
                {d.ultimas.map((v) => (
                  <tr key={v.id}>
                    <td>{v.id}</td>
                    <td>{v.fecha}</td>
                    <td>{v.cliente}</td>
                    <td>{v.producto}</td>
                    <td className="num">{v.cantidad}</td>
                    <td className="num">{formatearPrecio(v.total)}</td>
                    <td className="metodo-pago">
                      {v.metodoPago}
                      {v.detallePago && <small>{v.detallePago}</small>}
                    </td>
                    <td>
                      <span className={`estado estado-${v.estado.toLowerCase()}`}>
                        {v.estado}
                      </span>
                    </td>
                    <td>
                      <BorrarConfirmar
                        etiqueta="Borrar"
                        descripcion={`Borrar el pedido ${v.id}`}
                        onConfirmar={() => eliminarPedido(v.id)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="vacio">
            Cuando un cliente finalice una compra, aparecerá aquí.
          </p>
        )}
      </section>
    </>
  );
}