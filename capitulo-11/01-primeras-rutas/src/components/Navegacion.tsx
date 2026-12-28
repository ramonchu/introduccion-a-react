// Capítulo 11 · Navegación con Link
// src/components/Navegacion.tsx
import { Link } from 'react-router'

export default function Navegacion() {
  return (
    <nav>
      <Link to="/">Inicio</Link>
      <Link to="/sobre-nosotros">
        Sobre nosotros
      </Link>
      <Link to="/contacto">Contacto</Link>
    </nav>
  )
}
