// Capítulo 10 · useMemo: cálculos costosos › Ejemplo: filtrar y ordenar una lista grande
import { useState, useMemo } from 'react'

interface Producto {
  id: number
  nombre: string
  precio: number
}

type Props = {
  productos: Producto[]
}

function ListaProductos({ productos }: Props) {
  const [filtro, setFiltro] = useState('')
  const [orden, setOrden] = useState<
    'asc' | 'desc'
  >('asc')

  const productosFiltrados = useMemo(() => {
    const filtrados = productos.filter(p =>
      p.nombre
        .toLowerCase()
        .includes(filtro.toLowerCase())
    )
    return filtrados.sort((a, b) =>
      orden === 'asc'
        ? a.precio - b.precio
        : b.precio - a.precio
    )
  }, [productos, filtro, orden])

  return (
    <>
      <input
        value={filtro}
        onChange={e => setFiltro(e.target.value)}
        placeholder="Filtrar por nombre"
      />
      <button
        onClick={() =>
          setOrden(o =>
            o === 'asc' ? 'desc' : 'asc'
          )
        }
      >
        Orden: {orden}
      </button>
      <ul>
        {productosFiltrados.map(p => (
          <li key={p.id}>
            {p.nombre} — {p.precio} €
          </li>
        ))}
      </ul>
    </>
  )
}

// Añadido: uso del componente
const catalogo: Producto[] = [
  { id: 1, nombre: 'Teclado', precio: 49 },
  { id: 2, nombre: 'Ratón', precio: 29 },
  { id: 3, nombre: 'Monitor', precio: 299 },
]

export default function Ejemplo() {
  return <ListaProductos productos={catalogo} />
}
