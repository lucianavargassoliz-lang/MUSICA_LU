import Link from "next/link";
import { ENLACES, NOMBRE_MARCA } from "./enlaces";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-marca">
        <p className="logo">{NOMBRE_MARCA}</p>
        <p>
          Tu estudio musical digital, tienda y lab todo-en-uno. Instrumentos,
          canciones y las historias detrás de cada una mostrandote lo bonito que es alegrar la vida con un poquito de sonido.
        </p>
      </div>

      <nav aria-label="Explorar">
        <h2>Explorar</h2>
        <ul>
          {ENLACES.map((e) => (
            <li key={e.href}>
              <Link href={e.href}>{e.texto}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <nav aria-label="Cuenta">
        <h2>Cuenta</h2>
        <ul>
          <li>
            <Link href="/login?rol=cliente">Entrar como cliente</Link>
          </li>
          <li>
            <Link href="/login?rol=admin">Entrar como admin</Link>
          </li>
          <li>
            <Link href="/registro">Crear cuenta</Link>
          </li>
        </ul>
      </nav>

      <p className="footer-legal">
        © {new Date().getFullYear()} {NOMBRE_MARCA}. Todos los derechos
        reservados.
      </p>
    </footer>
  );
}