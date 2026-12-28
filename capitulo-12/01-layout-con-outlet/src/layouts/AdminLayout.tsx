// Capítulo 12 · Layouts con rutas anidadas › El componente Outlet
// src/layouts/AdminLayout.tsx
import { Outlet, NavLink } from 'react-router';

export function AdminLayout() {
  return (
    <div className="admin-shell">
      <nav className="sidebar">
        <NavLink to="/admin/usuarios">
          Usuarios
        </NavLink>
        <NavLink to="/admin/productos">
          Productos
        </NavLink>
      </nav>

      <main className="content">
        {/* Aquí aparece la ruta hija */}
        <Outlet />
      </main>
    </div>
  );
}
