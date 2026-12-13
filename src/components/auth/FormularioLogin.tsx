"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useSesion } from "@/components/cliente/sesion";
import { NOMBRE_MARCA } from "@/components/cliente/enlaces";
import type { Rol } from "@/data/usuarios";

export default function FormularioLogin() {
  const router = useRouter();
  const params = useSearchParams();
  const { usuario, listo, iniciarSesion } = useSesion();
  const [nombre, setNombre] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");

  const pedido = params.get("rol");
  const rolRequerido: Rol | undefined =
    pedido === "admin" || pedido === "cliente" ? pedido : undefined;

  useEffect(() => {
    if (listo && usuario) {
      router.replace(usuario.rol === "admin" ? "/admin" : "/");
    }
  }, [listo, usuario, router]);

  const titulo =
    rolRequerido === "admin"
      ? "Acceso de administrador"
      : rolRequerido === "cliente"
        ? "Acceso de cliente"
        : "Iniciar sesión";

  const alEnviar = (e: React.FormEvent) => {
    e.preventDefault();
    const r = iniciarSesion(nombre, clave, rolRequerido);
    if (!r.ok) {
      setError(
        r.motivo === "rol"
          ? `Esta cuenta no es de ${rolRequerido === "admin" ? "administrador" : "cliente"}.`
          : "Usuario o contraseña incorrectos."
      );
    }
  };

  return (
    <div className="login-tarjeta">
      <p className="logo">{NOMBRE_MARCA}</p>
      <h1>{titulo}</h1>

      <form className="login-form" onSubmit={alEnviar}>
        <div className="campo">
          <label htmlFor="usuario">CORREO</label>
          <input
            id="usuario"
            type="text"
            autoComplete="username"
            value={nombre}
            onChange={(e) => {
              setNombre(e.target.value);
              setError("");
            }}
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="clave">CONTRASEÑA</label>
          <input
            id="clave"
            type="password"
            autoComplete="current-password"
            value={clave}
            onChange={(e) => {
              setClave(e.target.value);
              setError("");
            }}
            required
          />
        </div>

        {error && (
          <p className="login-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="boton login-enviar">
          Ingresar
        </button>
      </form>

      <Link href="/" className="login-volver">
        Volver a la tienda
      </Link>
    </div>
  );
}