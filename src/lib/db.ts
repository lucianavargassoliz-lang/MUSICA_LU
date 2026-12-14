// "Base de datos" sencilla: un archivo db.json en la raíz del proyecto.
// Solo se usa en el servidor (páginas y rutas de /api), nunca en el navegador.
import { readFile, writeFile } from "fs/promises";
import path from "path";
import type { Producto } from "@/data/productos";

const ARCHIVO = path.join(process.cwd(), "db.json");

// Las listas que guarda el db.json
export const COLECCIONES = ["productos", "pedidos", "calificaciones"] as const;
export type Coleccion = (typeof COLECCIONES)[number];

type DB = Record<Coleccion, unknown[]>;

// Lee todo el archivo (si no existe, empieza vacío)
export async function leerDB(): Promise<DB> {
  try {
    const texto = await readFile(ARCHIVO, "utf8");
    const datos = JSON.parse(texto);
    return {
      productos: datos.productos ?? [],
      pedidos: datos.pedidos ?? [],
      calificaciones: datos.calificaciones ?? [],
    };
  } catch {
    return { productos: [], pedidos: [], calificaciones: [] };
  }
}

// Escribe todo el archivo, con sangría para que se pueda leer fácil
export async function guardarDB(db: DB) {
  await writeFile(ARCHIVO, JSON.stringify(db, null, 2) + "\n", "utf8");
}

// Atajo para las páginas: la lista de productos ya con su tipo
export async function leerProductos(): Promise<Producto[]> {
  const db = await leerDB();
  return db.productos as Producto[];
}
