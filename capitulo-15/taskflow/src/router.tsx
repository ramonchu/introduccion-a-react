// src/router.tsx
import { Routes, Route, Navigate } from "react-router";
import { lazy, Suspense } from "react";
import { RutaProtegida } from "./components/RutaProtegida";
import { LoginPage } from "./pages/LoginPage";

const ProyectosPage = lazy(
  () => import("./pages/ProyectosPage")
);
const TareasPage = lazy(
  () => import("./pages/TareasPage")
);
const NuevaTareaPage = lazy(
  () => import("./pages/NuevaTareaPage")
);

export function AppRouter() {
  return (
    <Suspense fallback={<p>Cargando...</p>}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        {/* Rutas protegidas */}
        <Route element={<RutaProtegida />}>
          <Route
            path="/proyectos"
            element={<ProyectosPage />}
          />
          <Route
            path="/proyectos/:id/tareas"
            element={<TareasPage />}
          />
          <Route
            path="/proyectos/:id/tareas/nueva"
            element={<NuevaTareaPage />}
          />
          <Route
            path="/proyectos/:id/tareas/:tareaId/editar"
            element={<NuevaTareaPage />}
          />
        </Route>

        {/* Cualquier otra URL, incluida la raíz, va al login */}
        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />
      </Routes>
    </Suspense>
  );
}
