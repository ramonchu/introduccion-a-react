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

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<AdminLayout />}>
          <Route
            path="usuarios"
            element={<Usuarios />}
          />
          <Route
            path="productos"
            element={<Productos />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
