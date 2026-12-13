"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSesion } from "@/components/cliente/sesion";

// Solo deja ver el contenido si hay un administrador con sesión
export default function ProtegerAdmin({
  children,
}: {
  children: React.ReactNode;
}) {
  const { usuario, listo } = useSesion();
  const router = useRouter();
  const permitido = usuario?.rol === "admin";

  useEffect(() => {
    if (listo && !permitido) router.replace("/login?rol=admin");
  }, [listo, permitido, router]);

  if (!listo || !permitido) {
    return (
      <p className="cargando-admin" role="status">
        Comprobando acceso…
      </p>
    );
  }

  return <>{children}</>;
}