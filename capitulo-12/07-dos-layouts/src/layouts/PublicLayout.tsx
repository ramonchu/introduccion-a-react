// Capítulo 12 · Múltiples layouts en la misma app › Definir los dos layouts
// src/layouts/PublicLayout.tsx
import { Outlet, Link } from 'react-router';

export function PublicLayout() {
  return (
    <div className="public-shell">
      <header className="public-header">
        <Link to="/" className="logo">
          MiTienda
        </Link>
        <nav>
          <Link to="/sobre-nosotros">
            Sobre nosotros
          </Link>
          <Link to="/login">Acceder</Link>
        </nav>
      </header>

      <main className="public-main">
        <Outlet />
      </main>

      <footer className="public-footer">
        <p>© {new Date().getFullYear()} MiTienda · Aviso legal · Cookies</p>
      </footer>
    </div>
  );
}
