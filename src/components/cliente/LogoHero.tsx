"use client";

import { useEffect, useRef, useState } from "react";

const LOGO = "/artistas/logo.png";

export default function LogoHero() {
  const [falta, setFalta] = useState(false);
  const img = useRef<HTMLImageElement>(null);

  // Si la imagen falló antes de que cargue React, onError no se entera
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setFalta(true);
  }, []);

  if (falta) return null;

  return (
    <div className="hero-logo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={img} src={LOGO} alt="Logo de MELODÍA" onError={() => setFalta(true)} />
    </div>
  );
}
