import Header from "@/components/cliente/header";
import MenuDesplegable from "@/components/cliente/menudesplegable";
import Footer from "@/components/cliente/footer";
import PanelCarrito from "@/components/cliente/panelcarrito";
import { CarritoProvider } from "@/components/cliente/carrito";
import { BotonMusica, MusicaFondoProvider } from "@/components/cliente/MusicaFondo";

export default function ClienteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CarritoProvider>
      <MusicaFondoProvider>
      <div className="app">
        <div className="fondo" aria-hidden="true" />
        <Header />
        <div className="cuerpo">
          <MenuDesplegable />
          <main className="principal">{children}</main>
        </div>
        <Footer />
      </div>
      <PanelCarrito />
      <BotonMusica flotante />
      </MusicaFondoProvider>
    </CarritoProvider>
  );
}