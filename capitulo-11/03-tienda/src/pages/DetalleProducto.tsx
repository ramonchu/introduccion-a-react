// Capítulo 11 · Parámetros de URL › Cargar datos según el parámetro
// src/pages/DetalleProducto.tsx
import { useParams, Navigate } from 'react-router'
import { useFetch } from '../hooks/useFetch'

interface Producto {
  id: number
  title: string
  price: number
  description: string
}

export default function DetalleProducto() {
  const { id } = useParams<{ id: string }>()

  const { datos: producto, cargando, error } =
    useFetch<Producto>(
      `https://dummyjson.com/products/${id}`
    )

  if (cargando) {
    return <p>Cargando producto...</p>
  }

  // Si la API devuelve error o no encuentra el
  // producto, vamos a /404 (la captura el comodín *)
  if (error || !producto) {
    return <Navigate to="/404" replace />
  }

  return (
    <article>
      <h1>{producto.title}</h1>
      <p className="precio">
        {producto.price.toFixed(2)} €
      </p>
      <p>{producto.description}</p>
    </article>
  )
}
