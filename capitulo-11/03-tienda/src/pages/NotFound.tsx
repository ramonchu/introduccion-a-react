// Capítulo 11 · Redirección y página 404 › Página 404
// src/pages/NotFound.tsx
import { Link } from 'react-router'

export default function NotFound() {
  return (
    <div>
      <h1>404 — Página no encontrada</h1>
      <p>
        La URL que buscas no existe.
      </p>
      <Link to="/">Volver al inicio</Link>
    </div>
  )
}
