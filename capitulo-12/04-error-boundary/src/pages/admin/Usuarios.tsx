// Capítulo 12 · Layouts con rutas anidadas › Pasar datos del layout al hijo con Outlet context
// src/pages/admin/Usuarios.tsx
import { useOutletContext } from 'react-router';

interface AdminOutletContext {
  usuario: {
    id: number;
    nombre: string;
    rol: 'superadmin' | 'editor';
  };
}

export default function Usuarios() {
  const { usuario } =
    useOutletContext<AdminOutletContext>();

  return (
    <div>
      <h1>Gestión de usuarios</h1>
      {usuario.rol === 'superadmin' && (
        <button>Crear nuevo usuario</button>
      )}
      {/* listado de usuarios */}
    </div>
  );
}
