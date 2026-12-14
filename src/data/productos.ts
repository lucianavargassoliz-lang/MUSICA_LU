export type Categoria = "Cuerdas" | "Teclados" | "Viento" | "Percusión" | "Equipamiento";

export type Producto = {
  id: string;
  nombre: string;
  categoria: Categoria;
  precio: number; // en bolivianos
  imagen: string; // en public/img
  audio?: string; // en public/audio (el equipamiento no tiene sonido)
  descripcion: string;
  caracteristicas: string[];
};

export const CATEGORIAS: Categoria[] = ["Cuerdas", "Teclados", "Viento", "Percusión", "Equipamiento"];

// Productos que salen en "Ofertas del día" del Inicio (en este orden)
export const OFERTAS_IDS = [
  "kz-edx-pro-black",
  "kz-edx-pro-cristal",
  "kz-edx-pro-cyan",
  "kz-zsn-pro",
  "kz-combo-edx-estuche",
  "kz-estuche-rigido",
  "kz-estuche-ovalado",
  "kz-cable-repuesto",
  "kz-almohadillas",
  "adaptador-6-3",
];

// La lista de productos ahora está en db.json (en la raíz del proyecto).
// Para agregar, cambiar o borrar productos, edita ese archivo.
