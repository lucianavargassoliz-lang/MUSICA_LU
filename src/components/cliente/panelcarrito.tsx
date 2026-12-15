"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useCarrito } from "./carrito";
import { useSesion } from "./sesion";
import JuegoCupon from "./JuegoCupon";
import ElegirPago from "./ElegirPago";
import { formatearPrecio } from "@/lib/formato";

export default function PanelCarrito() {
  const {
    items,
    total,
    cantidadTotal,
    ultimoPedido,
    abierto,
    cerrar,
    cambiarCantidad,
    quitar,
    vaciar,
    comprar,
  } = useCarrito();
  const { usuario } = useSesion();
  const botonCerrar = useRef<HTMLButtonElement>(null);
  const [jugando, setJugando] = useState(false);
  const jugandoRef = useRef(false);

  // Después del cupón se elige cómo pagar (tarjeta o QR)
  const [descuentoGanado, setDescuentoGanado] = useState<number | null>(null);

  useEffect(() => {
    jugandoRef.current = jugando || descuentoGanado !== null;
  }, [jugando, descuentoGanado]);

  const salirDelJuego = useCallback(() => setJugando(false), []);
  const salirDelPago = useCallback(() => setDescuentoGanado(null), []);

  useEffect(() => {
    if (!abierto) return;
    const alTecla = (e: KeyboardEvent) => {
      // Si el cupón está abierto, Escape solo cierra el cupón
      if (e.key === "Escape" && !jugandoRef.current) cerrar();
    };
    document.addEventListener("keydown", alTecla);
    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    botonCerrar.current?.focus();
    return () => {
      document.removeEventListener("keydown", alTecla);
      document.body.style.overflow = previo;
    };
  }, [abierto, cerrar]);

  if (!abierto) return null;

  return (
    <>
      <div className="carrito-capa" onClick={cerrar} aria-hidden="true" />
      <aside
        className="carrito"
        role="dialog"
        aria-modal="true"
        aria-labelledby="carrito-titulo"
      >
        <div className="carrito-cabecera">
          <h2 id="carrito-titulo">
            {ultimoPedido ? "Compra realizada" : `Tu carrito (${cantidadTotal})`}
          </h2>
          <button
            ref={botonCerrar}
            type="button"
            className="carrito-cerrar"
            onClick={cerrar}
            aria-label="Cerrar carrito"
          >
            ✕
          </button>
        </div>

        {ultimoPedido ? (
          <div className="compra-ok" role="status">
            <div className="compra-ok-cabecera">
              <span className="compra-ok-marca" aria-hidden="true">
                ✓
              </span>
              <p className="compra-ok-titulo">¡Gracias por tu compra, {ultimoPedido.cliente}!</p>
              <p className="carrito-item-precio">
                Pedido {ultimoPedido.id} ·{" "}
                {new Date(ultimoPedido.fecha).toLocaleString("es", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
              <span className="estado estado-pagado">Comprado ✓</span>
            </div>

            <ul className="compra-ok-lista">
              {ultimoPedido.items.map((i) => (
                <li key={i.id}>
                  <span>
                    {i.cantidad} × {i.nombre}
                  </span>
                  <span>{formatearPrecio(i.precio * i.cantidad)}</span>
                </li>
              ))}
            </ul>

            {!!ultimoPedido.descuento && ultimoPedido.subtotal !== undefined && (
              <p className="carrito-item-precio compra-ok-descuento">
                <span>Cupón de dados −{ultimoPedido.descuento}%</span>
                <span>
                  −{formatearPrecio(ultimoPedido.subtotal - ultimoPedido.total)}
                </span>
              </p>
            )}

            <p className="carrito-total">
              <span>TOTAL PAGADO</span>
              <span>{formatearPrecio(ultimoPedido.total)}</span>
            </p>

            {ultimoPedido.metodoPago && (
              <p className="carrito-item-precio compra-ok-descuento">
                <span>Pagado con {ultimoPedido.metodoPago === "QR" ? "QR 📱" : "tarjeta 💳"}</span>
                <span>{ultimoPedido.detallePago}</span>
              </p>
            )}

            <Link href="/catalogo" className="boton" onClick={cerrar}>
              SEGUIR COMPRANDO
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="carrito-vacio">
            <p>Tu carrito está vacío.</p>
            <Link href="/catalogo" className="boton" onClick={cerrar}>
              VER EL CATALOGO
            </Link>
          </div>
        ) : (
          <>
            <ul className="carrito-lista">
              {items.map((i) => (
                <li key={i.id} className="carrito-item">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={i.imagen} alt="" />
                  <div>
                    <div className="carrito-item-fila">
                      <p className="carrito-item-nombre">{i.nombre}</p>
                      <button
                        type="button"
                        className="carrito-quitar"
                        onClick={() => quitar(i.id)}
                        aria-label={`Quitar ${i.nombre} del carrito`}
                      >
                        ✕
                      </button>
                    </div>
                    <p className="carrito-item-precio">
                      {formatearPrecio(i.precio)} c/u
                    </p>
                    <div className="carrito-controles">
                      <button
                        type="button"
                        onClick={() => cambiarCantidad(i.id, -1)}
                        aria-label={`Una unidad menos de ${i.nombre}`}
                      >
                        −
                      </button>
                      <span aria-label={`${i.cantidad} unidades`}>{i.cantidad}</span>
                      <button
                        type="button"
                        onClick={() => cambiarCantidad(i.id, 1)}
                        aria-label={`Una unidad más de ${i.nombre}`}
                      >
                        +
                      </button>
                      <span className="carrito-subtotal">
                        {formatearPrecio(i.precio * i.cantidad)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="carrito-pie">
              <p className="carrito-total">
                <span>Total</span>
                <span>{formatearPrecio(total)}</span>
              </p>

              {usuario ? (
                <button
                  type="button"
                  className="boton"
                  onClick={() => setJugando(true)}
                >
                  Finalizar compra
                </button>
              ) : (
                <Link
                  href="/login?rol=cliente"
                  className="boton"
                  onClick={cerrar}
                >
                  UPSI NECESITAS INICIAR SESIÓN
                </Link>
              )}

              <button type="button" className="carrito-vaciar" onClick={vaciar}>
                VACIAR CARRITO
              </button>
            </div>
          </>
        )}
      </aside>

      {jugando && usuario && (
        <JuegoCupon
          total={total}
          onCancelar={salirDelJuego}
          onTerminar={(descuento) => {
            setJugando(false);
            setDescuentoGanado(descuento);
          }}
        />
      )}

      {descuentoGanado !== null && usuario && (
        <ElegirPago
          total={Math.round(total * (1 - descuentoGanado / 100))}
          onCancelar={salirDelPago}
          onPagar={(pago) => {
            comprar(usuario.nombre, descuentoGanado, pago);
            setDescuentoGanado(null);
          }}
        />
      )}
    </>
  );
}