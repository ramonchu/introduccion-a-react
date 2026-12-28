// Capítulo 12 · Múltiples layouts en la misma app › Un mismo componente puede ser guardián y layout
// src/layouts/PrivateLayout.tsx
import { Outlet, NavLink, Navigate }
  from 'react-router';
import { useAuth } from '../context/AuthContext';

export function PrivateLayout() {
  const { estaAutenticado, cerrarSesion } = useAuth();

  // Actúa como guardián Y como layout
  if (!estaAutenticado) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="private-shell">
      {/* Sidebar resumido; añade aquí "Mi perfil" */}
      <aside className="sidebar">
        <NavLink to="/app/dashboard">
          Dashboard
        </NavLink>
        <NavLink to="/app/pedidos">
          Mis pedidos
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
