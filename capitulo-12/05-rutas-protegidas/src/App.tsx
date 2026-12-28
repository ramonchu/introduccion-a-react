// Capítulo 12 · Lazy loading de rutas › React.lazy y Suspense
// src/App.tsx
import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route }
  from 'react-router';
import { AdminLayout } from
  './layouts/AdminLayout';
// Añadido: los imports nuevos
import Login from './pages/Login';
import { AuthProvider } from
  './context/AuthContext';
import { RutaProtegida } from
  './components/RutaProtegida';

// Añadido: lo que se conserva de la versión anterior
// Importaciones diferidas
const Dashboard = React.lazy(
  () => import('./pages/admin/Dashboard')
);
const Usuarios = React.lazy(
  () => import('./pages/admin/Usuarios')
);
const Productos = React.lazy(
  () => import('./pages/admin/Productos')
);

function CargandoPagina() {
  return (
    <div className="loading-screen">
      Cargando...
    </div>
  );
}

// Añadido: la App nueva
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<CargandoPagina />}>
          <Routes>
            {/* Ruta pública */}
            <Route
              path="/login"
              element={<Login />}
            />

            {/* Grupo protegido */}
            <Route element={<RutaProtegida />}>
              <Route
                path="/admin"
                element={<AdminLayout />}
              >
                <Route
                  index
                  element={<Dashboard />}
                />
                <Route
                  path="usuarios"
                  element={<Usuarios />}
                />
                <Route
                  path="productos"
                  element={<Productos />}
                />
              </Route>
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}
