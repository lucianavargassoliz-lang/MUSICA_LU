"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { USUARIOS, type Rol } from "@/data/usuarios";

export type Usuario = { usuario: string; nombre: string; rol: Rol };

type Resultado =
  | { ok: true; usuario: Usuario }
  | { ok: false; motivo: "credenciales" | "rol" };

type ContextoSesion = {
  usuario: Usuario | null;
  listo: boolean; 
  iniciarSesion: (usuario: string, clave: string, rolRequerido?: Rol) => Resultado;
  cerrarSesion: () => void;
};

const Contexto = createContext<ContextoSesion | null>(null);
const CLAVE = "sesion";

export function SesionProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    try {
      const guardado = localStorage.getItem(CLAVE);
      if (guardado) {
        const datos = JSON.parse(guardado);
        const u = USUARIOS.find((x) => x.usuario === datos?.usuario);
        if (u) setUsuario({ usuario: u.usuario, nombre: u.nombre, rol: u.rol });
      }
    } catch {}
    setListo(true);
  }, []);

  const iniciarSesion = useCallback(
    (nombreUsuario: string, clave: string, rolRequerido?: Rol): Resultado => {
      const u = USUARIOS.find(
        (x) =>
          x.usuario === nombreUsuario.trim().toLowerCase() && x.clave === clave
      );
      if (!u) return { ok: false, motivo: "credenciales" };
      if (rolRequerido && u.rol !== rolRequerido) {
        return { ok: false, motivo: "rol" };
      }
      const sesion: Usuario = { usuario: u.usuario, nombre: u.nombre, rol: u.rol };
      setUsuario(sesion);
      try {
        localStorage.setItem(CLAVE, JSON.stringify({ usuario: u.usuario }));
      } catch {}
      return { ok: true, usuario: sesion };
    },
    []
  );

  const cerrarSesion = useCallback(() => {
    setUsuario(null);
    try {
      localStorage.removeItem(CLAVE);
    } catch {}
  }, []);

  return (
    <Contexto.Provider value={{ usuario, listo, iniciarSesion, cerrarSesion }}>
      {children}
    </Contexto.Provider>
  );
}

export function useSesion() {
  const ctx = useContext(Contexto);
  if (!ctx) throw new Error("useSesion debe usarse dentro de SesionProvider");
  return ctx;
}