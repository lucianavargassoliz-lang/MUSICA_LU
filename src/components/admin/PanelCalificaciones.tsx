"use client";

import { useEffect, useState } from "react";
import type { Calificacion } from "@/components/cliente/CalificarSalida";

// Calificaciones que dejan los clientes al salir (guardadas en db.json):
// nombre de la persona, estrellas y fecha, con el promedio arriba.
export default function PanelCalificaciones() {
  const [lista, setLista] = useState<Calificacion[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/calificaciones")
      .then((r) => {
        if (!r.ok) throw new Error("No se pudo leer la lista");
        return r.json();
      })
      .then(setLista)
      .catch(() => setError(true));
  }, []);

  const total = lista?.length ?? 0;
  const promedio = lista && total > 0 ? lista.reduce((s, c) => s + c.estrellas, 0) / total : 0;

  return (
    <section className="panel panel-calificaciones" aria-labelledby="t-calificaciones">
      <div className="panel-cabecera">
        <h2 id="t-calificaciones">Calificaciones de clientes</h2>
        {total > 0 && (
          <p>
            Promedio: <strong>{promedio.toFixed(1).replace(".", ",")}/5</strong> ({total}{" "}
            {total === 1 ? "calificación" : "calificaciones"})
          </p>
        )}
      </div>

      {lista && total > 0 ? (
        <div className="tabla-envoltorio calificaciones-lista">
          <table>
            <thead>
              <tr>
                <th>NOMBRE</th>
                <th>CALIFICACIÓN</th>
                <th>FECHA</th>
              </tr>
            </thead>
            <tbody>
              {lista.map((c) => (
                <tr key={c.id}>
                  <td>{c.nombre}</td>
                  <td>
                    <span className="estrellas" aria-hidden="true">
                      {"★".repeat(c.estrellas)}
                      <i>{"★".repeat(5 - c.estrellas)}</i>
                    </span>{" "}
                    {c.estrellas}/5
                  </td>
                  <td>
                    {new Date(c.fecha).toLocaleString("es", {
                      dateStyle: "short",
                      timeStyle: "short",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="vacio">
          {error
            ? "No se pudieron cargar las calificaciones."
            : lista
              ? "Cuando un cliente califique la página al salir, aparecerá aquí."
              : "Cargando calificaciones…"}
        </p>
      )}
    </section>
  );
}
