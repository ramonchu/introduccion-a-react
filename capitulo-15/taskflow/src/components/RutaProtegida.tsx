// src/components/RutaProtegida.tsx
import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth";

export function RutaProtegida() {
  const { usuario, cargando } = useAuth();

  if (cargando) {
    return <p>Cargando sesión...</p>;
  }

  return usuario ? <Outlet /> : <Navigate to="/login" replace />;
}
