"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { Producto } from "@/data/productos";
import type { DatosPago } from "./ElegirPago";

export type ItemCarrito = {
  id: string;
  nombre: string;
  precio: number;
  imagen: string;
  cantidad: number;
};

export type Pedido = {
  id: string;
  fecha: string; // ISO
  cliente: string;
  items: ItemCarrito[];
  subtotal?: number;
  descuento?: number; 
  total: number;
  estado: "Comprado";
  metodoPago?: "Tarjeta" | "QR";
  detallePago?: string; // "Visa •••• 4242" o la referencia del QR
};

type ContextoCarrito = {
  items: ItemCarrito[];
  cantidadTotal: number;
  total: number;
  pedidos: Pedido[];
  ultimoPedido: Pedido | null;
  abierto: boolean;
  abrir: () => void;
  cerrar: () => void;
  agregar: (p: Pick<Producto, "id" | "nombre" | "precio" | "imagen">) => void;
  cambiarCantidad: (id: string, delta: number) => void;
  quitar: (id: string) => void;
  vaciar: () => void;
  comprar: (cliente: string, descuento: number, pago: DatosPago) => Pedido | null;
  eliminarPedido: (id: string) => void;
  vaciarPedidos: () => void;
};
const Contexto = createContext<ContextoCarrito | null>(null);
const CLAVE = "carrito";
const API_PEDIDOS = "/api/pedidos";
const MAX_POR_PRODUCTO = 99;

export function CarritoProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>([]);
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [ultimoPedido, setUltimoPedido] = useState<Pedido | null>(null);
  const [listo, setListo] = useState(false);
  const [abierto, setAbierto] = useState(false);
  useEffect(() => {
    try {
      // El carrito es de cada persona: se queda en su navegador
      const guardado = localStorage.getItem(CLAVE);
      if (guardado) {
        const datos = JSON.parse(guardado);
        if (Array.isArray(datos)) setItems(datos);
      }
    } catch {}
    setListo(true);

    // Los pedidos se leen del db.json (a través de /api/pedidos)
    fetch(API_PEDIDOS)
      .then((r) => r.json())
      .then((datos) => Array.isArray(datos) && setPedidos(datos))
      .catch(() => {});
  }, []);

  // Guardar el carrito en cada cambio
  useEffect(() => {
    if (!listo) return;
    try {
      localStorage.setItem(CLAVE, JSON.stringify(items));
    } catch {}
  }, [items, listo]);

  const abrir = useCallback(() => setAbierto(true), []);
  const cerrar = useCallback(() => {
    setAbierto(false);
    setUltimoPedido(null);
  }, []);

  const agregar = (p: Pick<Producto, "id" | "nombre" | "precio" | "imagen">) =>
    setItems((prev) => {
      const existe = prev.find((i) => i.id === p.id);
      if (existe) {
        return prev.map((i) =>
          i.id === p.id
            ? { ...i, cantidad: Math.min(i.cantidad + 1, MAX_POR_PRODUCTO) }
            : i
        );
      }
      return [
        ...prev,
        { id: p.id, nombre: p.nombre, precio: p.precio, imagen: p.imagen, cantidad: 1 },
      ];
    });

  const cambiarCantidad = (id: string, delta: number) =>
    setItems((prev) =>
      prev
        .map((i) =>
          i.id === id
            ? { ...i, cantidad: Math.min(i.cantidad + delta, MAX_POR_PRODUCTO) }
            : i
        )
        .filter((i) => i.cantidad > 0)
    );

  const quitar = (id: string) =>
    setItems((prev) => prev.filter((i) => i.id !== id));

  const vaciar = () => setItems([]);

  const cantidadTotal = items.reduce((s, i) => s + i.cantidad, 0);
  const total = items.reduce((s, i) => s + i.precio * i.cantidad, 0);

  // Finalizar la compra: guarda el pedido y vacía el carrito
  const comprar = (cliente: string, descuento: number, pago: DatosPago): Pedido | null => {
    if (items.length === 0) return null;
    const ultimo = pedidos.reduce(
      (max, p) => Math.max(max, parseInt(p.id.slice(2), 10) || 0),
      1000
    );
    const nuevo: Pedido = {
      id: `P-${ultimo + 1}`,
      fecha: new Date().toISOString(),
      cliente,
      items,
      subtotal: total,
      descuento,
      total: Math.round(total * (1 - descuento / 100)),
      estado: "Comprado",
      metodoPago: pago.metodo,
      detallePago: pago.detalle,
    };
    setPedidos([nuevo, ...pedidos]);
    setItems([]);
    setUltimoPedido(nuevo);
    // Guardarlo en el db.json
    fetch(API_PEDIDOS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevo),
    }).catch(() => {});
    return nuevo;
  };

  const eliminarPedido = (id: string) => {
    setPedidos((prev) => prev.filter((p) => p.id !== id));
    fetch(`${API_PEDIDOS}?id=${encodeURIComponent(id)}`, { method: "DELETE" }).catch(() => {});
  };

  const vaciarPedidos = () => {
    setPedidos([]);
    fetch(API_PEDIDOS, { method: "DELETE" }).catch(() => {});
  };

  return (
    <Contexto.Provider
      value={{
        items,
        cantidadTotal,
        total,
        pedidos,
        ultimoPedido,
        abierto,
        abrir,
        cerrar,
        agregar,
        cambiarCantidad,
        quitar,
        vaciar,
        comprar,
        eliminarPedido,
        vaciarPedidos,
      }}
    >
      {children}
    </Contexto.Provider>
  );
}

export function useCarrito() {
  const ctx = useContext(Contexto);
  if (!ctx) throw new Error("useCarrito debe usarse dentro de CarritoProvider");
  return ctx;
}