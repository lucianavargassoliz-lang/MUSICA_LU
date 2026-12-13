import type { Metadata } from "next";
import { DM_Sans, Unbounded } from "next/font/google";
import "./globals.css";
import { SesionProvider } from "@/components/cliente/sesion";
import { CarritoProvider } from "@/components/cliente/carrito";

// DM Sans: textos, menús y botones
const textos = DM_Sans({
  subsets: ["latin"],
  variable: "--fuente",
});

// Unbounded: títulos, logo y precios
const titulos = Unbounded({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--fuente-display",
});

export const metadata: Metadata = {
  title: "MELODÍA",
  description: "Tu estudio musical digital, tienda y lab todo-en-uno.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" data-tema="oscuro" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("tema");if(t)document.documentElement.dataset.tema=t}catch(e){}`,
          }}
        />
      </head>
      <body className={`${textos.variable} ${titulos.variable}`}>
        <SesionProvider>
          <CarritoProvider>{children}</CarritoProvider>
        </SesionProvider>
      </body>
    </html>
  );
}