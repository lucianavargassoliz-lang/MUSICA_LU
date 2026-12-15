import type { Metadata } from "next";
import AdminVentas from "@/components/admin/AdminVentas";

export const metadata: Metadata = { title: "Ventas | Administración" };

export default function VentasAdminPage() {
  return <AdminVentas />;
}
