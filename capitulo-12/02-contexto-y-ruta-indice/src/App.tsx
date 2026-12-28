// Capítulo 12 · Layouts con rutas anidadas › Anidar rutas en el JSX de Routes
// src/App.tsx
import { BrowserRouter, Routes, Route } from
  'react-router';
import { AdminLayout } from
  './layouts/AdminLayout';
import Usuarios from
  './pages/admin/Usuarios';
import Productos from
  './pages/admin/Productos';
import Dashboard from './pages/admin/Dashboard'; // Añadido
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Añadido: el fragmento con la ruta índice
        // En App.tsx, después de importar Dashboard
        Añadido */}
        <Route path="/admin" element={<AdminLayout />}>
          {/* Ruta índice: activa en /admin */}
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
        {/* Añadido: cierre de la App anterior */}
      </Routes>
    </BrowserRouter>
  );
}
