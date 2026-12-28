// Capítulo 12 · Layouts con rutas anidadas › Pasar datos del layout al hijo con Outlet context
// src/layouts/AdminLayout.tsx
import { Outlet, NavLink } from 'react-router';
import { useEffect, useState } from 'react';

interface UsuarioAdmin {
  id: number;
  nombre: string;
  rol: 'superadmin' | 'editor';
}

export function AdminLayout() {
  const [usuario, setUsuario] =
    useState<UsuarioAdmin | null>(null);

  useEffect(() => {
    // Simula la carga del perfil del admin
    fetch('/perfil-admin.json')
      .then((r) => r.json())
      .then(setUsuario);
  }, []);

  if (!usuario) {
    return <p>Cargando panel...</p>;
  }

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <span>Hola, {usuario.nombre}</span>
      </header>

      <nav className="sidebar">
        <NavLink to="/admin/usuarios">
          Usuarios
        </NavLink>
        <NavLink to="/admin/productos">
          Productos
        </NavLink>
      </nav>

      <main className="content">
        {/* Pasamos el usuario a las hijas */}
        <Outlet context={{ usuario }} />
      </main>
    </div>
  );
}
