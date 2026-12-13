"use client";

import { useState } from "react";

type Props = {
  etiqueta: string; // texto del botón, p. ej. "Borrar"
  descripcion: string; // para lectores de pantalla
  onConfirmar: () => void;
};

// Botón de borrar con confirmación ("¿Seguro? Sí / No")
export default function BorrarConfirmar({ etiqueta, descripcion, onConfirmar }: Props) {
  const [seguro, setSeguro] = useState(false);

  if (!seguro) {
    return (
      <button
        type="button"
        className="borrar-boton"
        onClick={() => setSeguro(true)}
        aria-label={descripcion}
      >
        {etiqueta}
      </button>
    );
  }

  return (
    <span className="borrar" role="group" aria-label="Confirmar borrado">
      <span>Seguro?</span>
      <button
        type="button"
        className="borrar-boton borrar-peligro"
        onClick={() => {
          onConfirmar();
          setSeguro(false);
        }}
      >
        Sí
      </button>
      <button
        type="button"
        className="borrar-boton"
        onClick={() => setSeguro(false)}
      >
        No
      </button>
    </span>
  );
}