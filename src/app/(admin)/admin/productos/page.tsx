import type { Metadata } from "next";
import AdminProductos from "@/components/admin/AdminProductos";

export const metadata: Metadata = { title: "Productos | Administración" };

export default function ProductosAdminPage() {
  return <AdminProductos />;
}
