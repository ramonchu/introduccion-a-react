// Capítulo 11 · Pasar estado entre rutas con location.state › También funciona con Link
import { Link } from 'react-router' // Añadido

// Añadido: componente que da contexto al fragmento
export default function EnlaceConEstado() {
  return (
    <Link
      to="/confirmacion"
      state={{ nombre: 'Ana' }}
    >
      Continuar
    </Link>
  )
} // Añadido
