// API del db.json. Sirve para "pedidos" y "calificaciones":
//
//   GET    /api/pedidos            -> devuelve la lista
//   POST   /api/pedidos            -> agrega un elemento (al principio de la lista)
//   DELETE /api/pedidos?id=P-1001  -> borra ese elemento
//   DELETE /api/pedidos            -> borra todos
import { NextResponse } from "next/server";
import { COLECCIONES, guardarDB, leerDB, type Coleccion } from "@/lib/db";

type Ctx = { params: Promise<{ coleccion: string }> };

// Revisa que la colección exista; si no, devuelve null
async function coleccionDe(ctx: Ctx): Promise<Coleccion | null> {
  const { coleccion } = await ctx.params;
  return (COLECCIONES as readonly string[]).includes(coleccion) ? (coleccion as Coleccion) : null;
}

const noExiste = () => NextResponse.json({ error: "Esa colección no existe" }, { status: 404 });

export async function GET(_req: Request, ctx: Ctx) {
  const col = await coleccionDe(ctx);
  if (!col) return noExiste();
  const db = await leerDB();
  return NextResponse.json(db[col]);
}

export async function POST(req: Request, ctx: Ctx) {
  const col = await coleccionDe(ctx);
  if (!col) return noExiste();
  const nuevo = await req.json();
  const db = await leerDB();
  db[col] = [nuevo, ...db[col]];
  await guardarDB(db);
  return NextResponse.json(nuevo, { status: 201 });
}

export async function DELETE(req: Request, ctx: Ctx) {
  const col = await coleccionDe(ctx);
  if (!col) return noExiste();
  const id = new URL(req.url).searchParams.get("id");
  const db = await leerDB();
  db[col] = id ? db[col].filter((x) => (x as { id?: string }).id !== id) : [];
  await guardarDB(db);
  return NextResponse.json({ ok: true });
}
