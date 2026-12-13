export default function InicioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="app">
      <div className="fondo" aria-hidden="true" />
      <main className="login-pagina">{children}</main>
    </div>
  );
}