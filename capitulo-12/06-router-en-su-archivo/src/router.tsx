// Capítulo 12 · Estructura de rutas en un archivo separado › El archivo router.tsx
// src/router.tsx
import React, { Suspense } from 'react';
import { Routes, Route } from
  'react-router';
import { AdminLayout } from
  './layouts/AdminLayout';
import { RutaProtegida } from
  './components/RutaProtegida';
import Login from './pages/Login';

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
  return <div>Cargando...</div>;
}

export function AppRouter() {
  return (
    <Suspense fallback={<CargandoPagina />}>
      <Routes>
        <Route
          path="/login"
          element={<Login />}
        />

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
  );
}
