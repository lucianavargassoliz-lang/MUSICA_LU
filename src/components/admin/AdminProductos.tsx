"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CATEGORIAS, type Categoria, type Producto } from "@/data/productos";
import { formatearPrecio } from "@/lib/formato";
import BorrarConfirmar from "./BorrarConfirmar";

// Página del admin para agregar y borrar productos.
// Todo se guarda en db.json a través de /api/productos.

const API = "/api/productos";

// "Guitarra Eléctrica" -> "guitarra-electrica"
const crearId = (nombre: string) =>
  nombre
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const VACIO = {
  nombre: "",
  categoria: "Cuerdas" as Categoria,
  precio: "",
  imagen: "",
  audio: "",
  descripcion: "",
  caracteristicas: "",
};

export default function AdminProductos() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [cargando, setCargando] = useState(true);
  const [form, setForm] = useState(VACIO);
  const [mensaje, setMensaje] = useState("");

  // Leer la lista al abrir la página
  useEffect(() => {
    fetch(API)
      .then((r) => r.json())
      .then((lista) => Array.isArray(lista) && setProductos(lista))
      .catch(() => setMensaje("No se pudo leer db.json"))
      .finally(() => setCargando(false));
  }, []);

  const cambiar = (campo: keyof typeof VACIO, valor: string) =>
    setForm((f) => ({ ...f, [campo]: valor }));

  const agregar = async (e: React.FormEvent) => {
    e.preventDefault();

    // Un id a partir del nombre; si ya existe, se le agrega un número
    const base = crearId(form.nombre) || "producto";
    let id = base;
    for (let n = 2; productos.some((p) => p.id === id); n++) id = `${base}-${n}`;

    // La imagen se escribe solo con su nombre (ej. "bateria.png") y va en public/img
    const imagen = form.imagen.trim();
    const audio = form.audio.trim();

    const nuevo: Producto = {
      id,
      nombre: form.nombre.trim(),
      categoria: form.categoria,
      precio: Math.round(Number(form.precio)),
      imagen: imagen.startsWith("/") ? imagen : `/img/${imagen}`,
      ...(audio && { audio: audio.startsWith("/") ? audio : `/audio/${audio}` }),
      descripcion: form.descripcion.trim(),
      caracteristicas: form.caracteristicas
        .split("\n")
        .map((c) => c.trim())
        .filter(Boolean),
    };

    const r = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevo),
    });
    if (!r.ok) {
      setMensaje("No se pudo guardar el producto");
      return;
    }
    setProductos((lista) => [nuevo, ...lista]);
    setForm(VACIO);
    setMensaje(`✔ "${nuevo.nombre}" se agregó al catálogo`);
  };

  const borrar = async (p: Producto) => {
    await fetch(`${API}?id=${encodeURIComponent(p.id)}`, { method: "DELETE" });
    setProductos((lista) => lista.filter((x) => x.id !== p.id));
    setMensaje(`"${p.nombre}" se borró del catálogo`);
  };

  return (
    <>
      <p>
        <Link href="/admin" className="admin-volver">
          ← Volver al dashboard
        </Link>
      </p>
      <h1 className="titulo-pagina">PRODUCTOS</h1>
      <p className="subtitulo-pagina">
        Agrega o borra productos del catálogo. Se guardan en db.json.
      </p>

      <section className="panel" aria-labelledby="t-nuevo">
        <h2 id="t-nuevo">Nuevo producto</h2>

        <form className="producto-form" onSubmit={agregar}>
          <div className="campo">
            <label htmlFor="p-nombre">Nombre</label>
            <input
              id="p-nombre"
              required
              value={form.nombre}
              onChange={(e) => cambiar("nombre", e.target.value)}
              placeholder="Batería Acústica"
            />
          </div>

          <div className="campo">
            <label htmlFor="p-categoria">Categoría</label>
            <select
              id="p-categoria"
              value={form.categoria}
              onChange={(e) => cambiar("categoria", e.target.value)}
            >
              {CATEGORIAS.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="campo">
            <label htmlFor="p-precio">Precio (Bs.)</label>
            <input
              id="p-precio"
              type="number"
              min="1"
              step="1"
              required
              value={form.precio}
              onChange={(e) => cambiar("precio", e.target.value)}
              placeholder="1500"
            />
          </div>

          <div className="campo">
            <label htmlFor="p-imagen">Imagen (archivo en public/img)</label>
            <input
              id="p-imagen"
              required
              value={form.imagen}
              onChange={(e) => cambiar("imagen", e.target.value)}
              placeholder="bateria.png"
            />
          </div>

          <div className="campo">
            <label htmlFor="p-audio">Sonido (opcional, archivo en public/audio)</label>
            <input
              id="p-audio"
              value={form.audio}
              onChange={(e) => cambiar("audio", e.target.value)}
              placeholder="bateria.mp3"
            />
          </div>

          <div className="campo campo-ancho">
            <label htmlFor="p-descripcion">Descripción</label>
            <input
              id="p-descripcion"
              required
              value={form.descripcion}
              onChange={(e) => cambiar("descripcion", e.target.value)}
              placeholder="Ritmo potente para ensayar en casa."
            />
          </div>

          <div className="campo campo-ancho">
            <label htmlFor="p-caracteristicas">Características (una por línea)</label>
            <textarea
              id="p-caracteristicas"
              rows={3}
              value={form.caracteristicas}
              onChange={(e) => cambiar("caracteristicas", e.target.value)}
              placeholder={"5 tambores\n3 platillos\nIncluye banqueta"}
            />
          </div>

          <div className="campo-ancho producto-form-pie">
            <button type="submit" className="boton">
              Agregar producto
            </button>
            <p role="status" aria-live="polite" className="producto-form-mensaje">
              {mensaje}
            </p>
          </div>
        </form>
      </section>

      <section className="panel" aria-labelledby="t-lista">
        <h2 id="t-lista">Productos en el catálogo ({productos.length})</h2>
        {cargando ? (
          <p className="vacio">Cargando…</p>
        ) : (
          <div className="tabla-envoltorio">
            <table>
              <thead>
                <tr>
                  <th>NOMBRE</th>
                  <th>CATEGORÍA</th>
                  <th className="num">PRECIO</th>
                  <th>IMAGEN</th>
                  <th>ACCIONES</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((p) => (
                  <tr key={p.id}>
                    <td>{p.nombre}</td>
                    <td>{p.categoria}</td>
                    <td className="num">{formatearPrecio(p.precio)}</td>
                    <td>{p.imagen}</td>
                    <td>
                      <BorrarConfirmar
                        etiqueta="Borrar"
                        descripcion={`Borrar ${p.nombre}`}
                        onConfirmar={() => borrar(p)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
