// Capítulo 12 · Rutas protegidas › El componente RutaProtegida
// src/components/RutaProtegida.tsx
import { Navigate, Outlet } from
  'react-router';
import { useAuth } from
  '../context/AuthContext';

export function RutaProtegida() {
  const { estaAutenticado } = useAuth();

  if (!estaAutenticado) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
