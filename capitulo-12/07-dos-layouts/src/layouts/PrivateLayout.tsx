// Capítulo 12 · Múltiples layouts en la misma app › Definir los dos layouts
// src/layouts/PrivateLayout.tsx
import { Outlet, NavLink } from 'react-router';
import { useAuth } from '../context/AuthContext';

export function PrivateLayout() {
  const { cerrarSesion } = useAuth();

  return (
    <div className="private-shell">
      <aside className="sidebar">
        <NavLink to="/app/dashboard">
          Dashboard
        </NavLink>
        <NavLink to="/app/pedidos">
          Mis pedidos
        </NavLink>
        <NavLink to="/app/perfil">
          Mi perfil
        </NavLink>
        <button onClick={cerrarSesion}>
          Cerrar sesión
        </button>
      </aside>

      <main className="private-main">
        <Outlet />
      </main>
    </div>
  );
}
