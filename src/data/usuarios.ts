export type Rol = "admin" | "cliente";

export type UsuarioDemo = {
  usuario: string;
  clave: string;
  nombre: string;
  rol: Rol;
};

// SOLO PARA PRUEBAS: cuando conectemos la base de datos
// estos usuarios se reemplazan por los reales.
export const USUARIOS: UsuarioDemo[] = [
  { usuario: "admin", clave: "admin123", nombre: "Administrador", rol: "admin" },
  { usuario: "cliente", clave: "cliente123", nombre: "Cliente", rol: "cliente" },
];