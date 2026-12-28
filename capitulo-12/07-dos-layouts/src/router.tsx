// Capítulo 12 · Múltiples layouts en la misma app › El árbol de rutas completo
// src/router.tsx
import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router';
import { PublicLayout } from './layouts/PublicLayout';
import { PrivateLayout } from './layouts/PrivateLayout';
import { RutaProtegida } from './components/RutaProtegida';
import Login from './pages/Login';
import Inicio from './pages/Inicio';
import SobreNosotros from './pages/SobreNosotros';

// Páginas privadas en diferido
const Dashboard = React.lazy(
  () => import('./pages/app/Dashboard')
);
const Pedidos = React.lazy(
  () => import('./pages/app/Pedidos')
);
const Perfil = React.lazy(
  () => import('./pages/app/Perfil')
);

function CargandoPagina() {
  return <div>Cargando...</div>;
}

export function AppRouter() {
  return (
    <Suspense fallback={<CargandoPagina />}>
      <Routes>

        {/* Grupo público — sin path, solo layout */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Inicio />} />
          <Route
            path="/sobre-nosotros"
            element={<SobreNosotros />}
          />
          <Route path="/login" element={<Login />} />
        </Route>

        {/* Grupo privado — guardián + layout */}
        <Route element={<RutaProtegida />}>
          <Route element={<PrivateLayout />}>
            <Route
              path="/app/dashboard"
              element={<Dashboard />}
            />
            <Route
              path="/app/pedidos"
              element={<Pedidos />}
            />
            <Route
              path="/app/perfil"
              element={<Perfil />}
            />
          </Route>
        </Route>

      </Routes>
    </Suspense>
  );
}
