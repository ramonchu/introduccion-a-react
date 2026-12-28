// Capítulo 11 · Parámetros de URL › Lista que navega al detalle
import { useLocation } from 'react-router' // Añadido
// src/pages/ListaProductos.tsx
import { Link } from 'react-router'

const productos = [
  { id: 1, nombre: 'Camiseta básica' },
  { id: 2, nombre: 'Pantalón vaquero' },
  { id: 3, nombre: 'Zapatillas running' },
]

export default function ListaProductos() {
  // Añadido: el mensaje flash del apartado «Lo que debes saber sobre el state»
  // En la página de listado:
  const { state } = useLocation()
  const mensaje = (state as { mensaje?: string })?.mensaje

  return (
    <div>
      {mensaje && (
        <p className="alerta-exito">{mensaje}</p>
      )}
      {/* resto del listado */}
      {/* Añadido: el listado */}
      <ul>
        {productos.map((p) => (
          <li key={p.id}>
            <Link to={`/productos/${p.id}`}>
              {p.nombre}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
} // Añadido
