// Capítulo 11 · Parámetros de URL › Lista que navega al detalle
// src/pages/ListaProductos.tsx
import { Link } from 'react-router'

const productos = [
  { id: 1, nombre: 'Camiseta básica' },
  { id: 2, nombre: 'Pantalón vaquero' },
  { id: 3, nombre: 'Zapatillas running' },
]

export default function ListaProductos() {
  return (
    <ul>
      {productos.map((p) => (
        <li key={p.id}>
          <Link to={`/productos/${p.id}`}>
            {p.nombre}
          </Link>
        </li>
      ))}
    </ul>
  )
}
