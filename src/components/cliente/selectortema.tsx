"use client";

import { useEffect, useState } from "react";

type Tema = "oscuro" | "claro";

export default function SelectorTema() {
  const [tema, setTema] = useState<Tema>("oscuro");

  useEffect(() => {
    const html = document.documentElement;
    const leer = () => setTema(html.dataset.tema === "claro" ? "claro" : "oscuro");
    leer();
    const observador = new MutationObserver(leer);
    observador.observe(html, { attributes: true, attributeFilter: ["data-tema"] });
    return () => observador.disconnect();
  }, []);

  const cambiar = (nuevo: Tema) => {
    setTema(nuevo);
    document.documentElement.dataset.tema = nuevo;
    try {
      localStorage.setItem("tema", nuevo);
    } catch {}
  };

  return (
    <div className="tema" role="group" aria-label="Tema de color">
      <button
        type="button"
        onClick={() => cambiar("claro")}
        aria-pressed={tema === "claro"}
        aria-label="Tema claro"
      >
        ☀
      </button>
      <button
        type="button"
        onClick={() => cambiar("oscuro")}
        aria-pressed={tema === "oscuro"}
        aria-label="Tema oscuro"
      >
        ☾
      </button>
    </div>
  );
}