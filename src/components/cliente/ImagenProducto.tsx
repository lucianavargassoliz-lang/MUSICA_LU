"use client";

import { useEffect, useRef, useState } from "react";
import { quitarFondo } from "./quitarFondo";

export default function ImagenProducto({ src, alt }: { src: string; alt: string }) {
  const [falta, setFalta] = useState(false);
  const [sinFondo, setSinFondo] = useState<string | null>(null);
  const [listo, setListo] = useState(false);
  const img = useRef<HTMLImageElement>(null);

  // Si la imagen falló antes de que cargue React, onError no se entera
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setFalta(true);
  }, []);

  useEffect(() => {
    let vigente = true;
    const espera = setTimeout(() => vigente && setListo(true), 2500);
    quitarFondo(src).then((url) => {
      if (!vigente) return;
      setSinFondo(url);
      setListo(true);
    });
    return () => {
      vigente = false;
      clearTimeout(espera);
    };
  }, [src]);

  if (falta) {
    return (
      <span className="imagen-falta" role="img" aria-label={alt}>
        🎵
      </span>
    );
  }

  return (
    <img
      ref={img}
      src={sinFondo ?? src}
      alt={alt}
      onError={() => setFalta(true)}
      // Invisible solo mientras se quita el fondo; luego aparece de golpe
      // (sin transición, para que nunca se quede trabada en invisible)
      style={listo ? undefined : { visibility: "hidden" }}
    />
  );
}
