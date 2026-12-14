// "Base de datos" sencilla: un archivo db.json en la raíz del proyecto.
// Solo se usa en el servidor (desde las rutas de /api), nunca en el navegador.
import { readFile, writeFile } from "fs/promises";
import path from "path";

const ARCHIVO = path.join(process.cwd(), "db.json");

// Las listas que guarda el db.json
export const COLECCIONES = ["pedidos", "calificaciones"] as const;
export type Coleccion = (typeof COLECCIONES)[number];

type DB = Record<Coleccion, unknown[]>;

// Lee todo el archivo (si no existe, empieza vacío)
export async function leerDB(): Promise<DB> {
  try {
    const texto = await readFile(ARCHIVO, "utf8");
    const datos = JSON.parse(texto);
    return { pedidos: datos.pedidos ?? [], calificaciones: datos.calificaciones ?? [] };
  } catch {
    return { pedidos: [], calificaciones: [] };
  }
}

// Escribe todo el archivo, con sangría para que se pueda leer fácil
export async function guardarDB(db: DB) {
  await writeFile(ARCHIVO, JSON.stringify(db, null, 2) + "\n", "utf8");
}
