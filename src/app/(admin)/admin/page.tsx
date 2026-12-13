import type { Metadata } from "next";
import DashboardContenido from "@/components/admin/DashboardContenido";

export const metadata: Metadata = { title: "Dashboard | Administración" };

export default function DashboardPage() {
  return <DashboardContenido />;
}