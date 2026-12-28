// Capítulo 12 · Gestión de errores en rutas con un Error Boundary › Una página de error reutilizable
// src/pages/ErrorPagina.tsx
export function ErrorPagina() {
  return (
    <div className="error-container">
      <h1>Algo ha salido mal</h1>
      <p>
        No hemos podido cargar esta sección.
        Inténtalo de nuevo en unos minutos.
      </p>
      <a href="/admin">Volver al inicio</a>
    </div>
  );
}
