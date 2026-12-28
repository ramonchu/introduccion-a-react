// Capítulo 11 · Pasar estado entre rutas con location.state › Leer el state con useLocation
// src/pages/Confirmacion.tsx
import { useLocation, Link } from 'react-router'

interface DatosAlta {
  nombre?: string
}

export default function Confirmacion() {
  const { state } = useLocation()
  const { nombre } = (state as DatosAlta | null) ?? {}

  return (
    <div>
      <h1>
        {nombre
          ? `¡Hola, ${nombre}!`
          : '¡Cuenta creada!'}
      </h1>
      <p>Tu cuenta ha sido creada correctamente.</p>
      <Link to="/">Ir al inicio</Link>
    </div>
  )
}
