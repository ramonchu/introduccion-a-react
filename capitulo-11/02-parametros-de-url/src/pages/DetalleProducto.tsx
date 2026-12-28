// Capítulo 11 · Parámetros de URL › Leer el parámetro con useParams
// src/pages/DetalleProducto.tsx
import { useParams } from 'react-router'

export default function DetalleProducto() {
  const { id } = useParams<{ id: string }>()

  return (
    <div>
      <h1>Producto #{id}</h1>
      <p>
        Aquí mostrarías los datos del producto
        con id {id}.
      </p>
    </div>
  )
}
