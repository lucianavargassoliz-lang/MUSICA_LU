"use client";

import { useEffect, useRef, useState } from "react";
import { formatearPrecio } from "@/lib/formato";

/* Datos del pago que se guardan con el pedido.
   De la tarjeta solo se guardan la marca y los últimos 4 números (nunca el número completo ni el CVV). */
export type DatosPago = {
  metodo: "Tarjeta" | "QR";
  detalle: string; // ej. "Visa •••• 4242" o "QR-8F3K2"
};

type Props = {
  total: number;
  onPagar: (pago: DatosPago) => void;
  onCancelar: () => void;
};

const VERIFICANDO_MS = 1500;

// Marca de la tarjeta según el primer número
function marcaDe(numero: string) {
  if (numero.startsWith("4")) return "Visa";
  if (/^5[1-5]/.test(numero)) return "Mastercard";
  if (/^3[47]/.test(numero)) return "Amex";
  return "Tarjeta";
}

// Algoritmo de Luhn: revisa que el número de tarjeta sea válido
function luhnValido(numero: string) {
  let suma = 0;
  let doble = false;
  for (let i = numero.length - 1; i >= 0; i--) {
    let d = Number(numero[i]);
    if (doble) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    suma += d;
    doble = !doble;
  }
  return suma % 10 === 0;
}

function vencimientoValido(texto: string) {
  const m = /^(\d{2})\/(\d{2})$/.exec(texto);
  if (!m) return false;
  const mes = Number(m[1]);
  const anio = 2000 + Number(m[2]);
  if (mes < 1 || mes > 12) return false;
  const ahora = new Date();
  return anio * 12 + mes >= ahora.getFullYear() * 12 + ahora.getMonth() + 1;
}

/* Dibuja un código QR (de ejemplo) a partir de un texto: siempre el mismo dibujo para el mismo texto */
function CodigoQR({ texto }: { texto: string }) {
  const N = 25;
  let semilla = 0;
  for (const c of texto) semilla = (semilla * 31 + c.charCodeAt(0)) >>> 0;
  const azar = () => {
    semilla = (semilla * 1664525 + 1013904223) >>> 0;
    return semilla / 2 ** 32;
  };

  const esOjo = (x: number, y: number) =>
    (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8);

  const celdas: React.ReactNode[] = [];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      if (!esOjo(x, y) && azar() > 0.5) {
        celdas.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
      }
    }
  }

  const ojo = (x: number, y: number) => (
    <g key={`ojo-${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
      <rect x={x + 2} y={y + 2} width="3" height="3" />
    </g>
  );

  return (
    <svg
      className="pago-qr"
      viewBox={`-2 -2 ${N + 4} ${N + 4}`}
      role="img"
      aria-label={`Código QR del pago ${texto}`}
      shapeRendering="crispEdges"
    >
      <rect x="-2" y="-2" width={N + 4} height={N + 4} fill="#fff" />
      <g fill="#0b2233">
        {celdas}
        {ojo(0, 0)}
        {ojo(N - 7, 0)}
        {ojo(0, N - 7)}
      </g>
    </svg>
  );
}

export default function ElegirPago({ total, onPagar, onCancelar }: Props) {
  const [metodo, setMetodo] = useState<"elegir" | "Tarjeta" | "QR">("elegir");
  const [verificando, setVerificando] = useState(false);
  const [error, setError] = useState("");
  const [titular, setTitular] = useState("");
  const [numero, setNumero] = useState("");
  const [vence, setVence] = useState("");
  const [cvv, setCvv] = useState("");
  const [referenciaQR] = useState(
    () => "QR-" + Math.random().toString(36).slice(2, 7).toUpperCase()
  );
  const primero = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    primero.current?.focus();
  }, [metodo]);

  useEffect(() => {
    const alTecla = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !verificando) onCancelar();
    };
    document.addEventListener("keydown", alTecla);
    return () => document.removeEventListener("keydown", alTecla);
  }, [verificando, onCancelar]);

  const soloNumeros = numero.replace(/\D/g, "");

  // Simula que el banco tarda un poco en aprobar el pago
  const terminar = (pago: DatosPago) => {
    setVerificando(true);
    setTimeout(() => onPagar(pago), VERIFICANDO_MS);
  };

  const pagarConTarjeta = (e: React.FormEvent) => {
    e.preventDefault();
    if (titular.trim().length < 3) return setError("Escribe el nombre del titular.");
    if (soloNumeros.length < 13 || !luhnValido(soloNumeros))
      return setError("El número de tarjeta no es válido.");
    if (!vencimientoValido(vence)) return setError("La fecha de vencimiento no es válida (MM/AA).");
    if (!/^\d{3,4}$/.test(cvv)) return setError("El CVV debe tener 3 o 4 números.");
    setError("");
    terminar({
      metodo: "Tarjeta",
      detalle: `${marcaDe(soloNumeros)} •••• ${soloNumeros.slice(-4)}`,
    });
  };

  // Agrupa el número de 4 en 4 mientras se escribe
  const alEscribirNumero = (v: string) =>
    setNumero(
      v
        .replace(/\D/g, "")
        .slice(0, 19)
        .replace(/(\d{4})(?=\d)/g, "$1 ")
    );

  const alEscribirVence = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 4);
    setVence(d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d);
  };

  return (
    <div className="cupon-capa">
      <div className="cupon pago" role="dialog" aria-modal="true" aria-labelledby="pago-titulo">
        <button
          type="button"
          className="carrito-cerrar cupon-cerrar"
          onClick={onCancelar}
          aria-label="Volver al carrito"
          disabled={verificando}
        >
          ✕
        </button>

        <h2 id="pago-titulo">
          {metodo === "elegir" ? "¿Cómo quieres pagar?" : metodo === "QR" ? "Pagar con QR" : "Pagar con tarjeta"}
        </h2>
        <p className="pago-total">
          Total a pagar: <strong>{formatearPrecio(total)}</strong>
        </p>

        {verificando ? (
          <div className="pago-verificando" role="status" aria-live="polite">
            <span className="pago-spinner" aria-hidden="true" />
            <p>Verificando el pago…</p>
          </div>
        ) : metodo === "elegir" ? (
          <div className="pago-opciones">
            <button
              ref={primero}
              type="button"
              className="pago-opcion"
              onClick={() => setMetodo("Tarjeta")}
            >
              <span aria-hidden="true">💳</span>
              <strong>Tarjeta</strong>
              <small>Débito o crédito</small>
            </button>
            <button type="button" className="pago-opcion" onClick={() => setMetodo("QR")}>
              <span aria-hidden="true">📱</span>
              <strong>QR</strong>
              <small>Escanea con tu banco</small>
            </button>
          </div>
        ) : metodo === "Tarjeta" ? (
          <form className="pago-form" onSubmit={pagarConTarjeta} noValidate>
            <div className="campo">
              <label htmlFor="pago-titular">Nombre del titular</label>
              <input
                id="pago-titular"
                autoFocus
                autoComplete="cc-name"
                value={titular}
                onChange={(e) => setTitular(e.target.value)}
              />
            </div>
            <div className="campo">
              <label htmlFor="pago-numero">Número de tarjeta</label>
              <input
                id="pago-numero"
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="0000 0000 0000 0000"
                value={numero}
                onChange={(e) => alEscribirNumero(e.target.value)}
              />
            </div>
            <div className="pago-fila">
              <div className="campo">
                <label htmlFor="pago-vence">Vence</label>
                <input
                  id="pago-vence"
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  placeholder="MM/AA"
                  value={vence}
                  onChange={(e) => alEscribirVence(e.target.value)}
                />
              </div>
              <div className="campo">
                <label htmlFor="pago-cvv">CVV</label>
                <input
                  id="pago-cvv"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  placeholder="123"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                />
              </div>
            </div>

            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="boton">
              Pagar {formatearPrecio(total)}
            </button>
            <button type="button" className="carrito-vaciar" onClick={() => setMetodo("elegir")}>
              ← Elegir otro método
            </button>
          </form>
        ) : (
          <div className="pago-qr-caja">
            <CodigoQR texto={referenciaQR} />
            <p className="carrito-item-precio">
              Escanea el código con la app de tu banco. Referencia: <b>{referenciaQR}</b>
            </p>
            <button
              ref={primero}
              type="button"
              className="boton"
              onClick={() => terminar({ metodo: "QR", detalle: referenciaQR })}
            >
              Ya pagué
            </button>
            <button type="button" className="carrito-vaciar" onClick={() => setMetodo("elegir")}>
              ← Elegir otro método
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
