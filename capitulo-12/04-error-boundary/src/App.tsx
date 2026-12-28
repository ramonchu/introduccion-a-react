// Capítulo 12 · Lazy loading de rutas › React.lazy y Suspense
// src/App.tsx
import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route }
  from 'react-router';
import { AdminLayout } from
  './layouts/AdminLayout';
import { ErrorBoundary } from './components/ErrorBoundary'; // Añadido
import { ErrorPagina } from './pages/ErrorPagina';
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

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<CargandoPagina />}>
        {/* Añadido: las rutas, dentro del boundary
        // En App.tsx, dentro de <BrowserRouter>
        Añadido */}
        <ErrorBoundary fallback={<ErrorPagina />}>
          <Routes>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="usuarios" element={<Usuarios />} />
              <Route path="productos" element={<Productos />} />
            </Route>
          </Routes>
        </ErrorBoundary>
        {/* Añadido: cierre de la App anterior */}
      </Suspense>
    </BrowserRouter>
  );
}
