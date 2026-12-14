"use client";

import { useEffect, useRef, useState } from "react";
import { NOMBRE_MARCA } from "./enlaces";

// Ventana que aparece cuando un cliente pulsa "Salir":
// pide el nombre de la persona y una calificación de 1 a 5 estrellas,
// y luego cierra la sesión.
// Las calificaciones se guardan en el db.json (a través de /api/calificaciones).

const TEXTOS = ["", "Muy mala", "Mala", "Regular", "Buena", "¡Excelente!"];

export type Calificacion = { id: string; usuario: string; nombre: string; estrellas: number; fecha: string };

type Props = {
  abierta: boolean;
  usuario: string;
  nombreInicial?: string; // se rellena con el nombre de la sesión, pero se puede cambiar
  alTerminar: () => void; // se llama al enviar o al salir sin calificar
  alCancelar: () => void; // vuelve a la página sin cerrar sesión
};

export default function CalificarSalida({ abierta, usuario, nombreInicial = "", alTerminar, alCancelar }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [nombre, setNombre] = useState("");
  const [estrellas, setEstrellas] = useState(0);
  const [encima, setEncima] = useState(0);
  const [enviada, setEnviada] = useState(false);

  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    if (abierta && !d.open) {
      setNombre(nombreInicial);
      setEstrellas(0);
      setEncima(0);
      setEnviada(false);
      d.showModal();
    } else if (!abierta && d.open) {
      d.close();
    }
  }, [abierta, nombreInicial]);

  const nombreLimpio = nombre.trim();
  const puedeEnviar = estrellas > 0 && nombreLimpio.length > 0;

  const enviar = () => {
    if (!puedeEnviar) return;
    const nueva: Calificacion = {
      id: `C-${Date.now()}`,
      usuario,
      nombre: nombreLimpio,
      estrellas,
      fecha: new Date().toISOString(),
    };
    fetch("/api/calificaciones", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nueva),
    }).catch(() => {});
    setEnviada(true);
    // Un momento para ver el "¡Gracias!" y luego se cierra la sesión
    setTimeout(alTerminar, 1200);
  };

  const mostrada = encima || estrellas;

  return (
    <dialog
      ref={dialogo}
      className="calificar"
      aria-labelledby="calificar-titulo"
      // La tecla Esc cierra la ventana: lo tomamos como "seguir en la página"
      onCancel={(e) => {
        e.preventDefault();
        alCancelar();
      }}
    >
      {enviada ? (
        <div className="calificar-gracias" role="status">
          <p className="calificar-emoji" aria-hidden="true">💜</p>
          <h2 id="calificar-titulo">¡Gracias por tu calificación, {nombreLimpio}!</h2>
          <p>Hasta pronto.</p>
        </div>
      ) : (
        <>
          <button type="button" className="calificar-cerrar" onClick={alCancelar} aria-label="Cerrar y seguir en la página">
            ×
          </button>

          <h2 id="calificar-titulo">¿Qué te pareció {NOMBRE_MARCA}?</h2>
          <p className="calificar-sub">Antes de irte, califica tu experiencia del 1 al 5.</p>

          <div className="campo calificar-nombre">
            <label htmlFor="calificar-nombre">Tu nombre</label>
            <input
              id="calificar-nombre"
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Escribe tu nombre"
              maxLength={60}
              autoComplete="name"
              required
            />
          </div>

          <div className="calificar-estrellas" role="radiogroup" aria-label="Calificación" onMouseLeave={() => setEncima(0)}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={estrellas === n}
                aria-label={`${n} de 5: ${TEXTOS[n]}`}
                className={n <= mostrada ? "activa" : ""}
                onMouseEnter={() => setEncima(n)}
                onFocus={() => setEncima(n)}
                onBlur={() => setEncima(0)}
                onClick={() => setEstrellas(n)}
              >
                ★
              </button>
            ))}
          </div>
          <p className="calificar-texto" aria-live="polite">
            {mostrada ? `${mostrada}/5 · ${TEXTOS[mostrada]}` : "Elige de 1 a 5 estrellas"}
            {estrellas > 0 && !nombreLimpio && " · Escribe tu nombre para enviar"}
          </p>

          <div className="calificar-acciones">
            <button type="button" className="boton boton-borde" onClick={alTerminar}>
              Salir sin calificar
            </button>
            <button type="button" className="boton" onClick={enviar} disabled={!puedeEnviar}>
              Enviar y salir
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
