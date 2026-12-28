// Capítulo 7 · Tipado del estado
import { useState } from 'react' // Añadido

// Añadido: componente que da contexto a los fragmentos
export default function Ejemplo() {
  const [cuenta, setCuenta] = useState(0)
  // cuenta: number
  // setCuenta acepta un número o una función (prev => nuevo)

  const [nombre, setNombre] = useState('')
  // nombre: string

  const [activo, setActivo] = useState(false)
  // activo: boolean

  // Añadido: unión con null
  const [usuario, setUsuario] = useState<string | null>(null)

  // Añadido: unión con undefined
  interface Producto {
    id: number
    nombre: string
    precio: number
  }

  const [producto, setProducto] =
    useState<Producto | undefined>(undefined)

  // Añadido: array vacío
  // Array vacío: TypeScript inferiría never[]
  const [items, setItems] = useState<string[]>([])

  // Añadido: muestra los valores y usa los setters
  return (
    <button
      onClick={() => {
        setCuenta((prev) => prev + 1)
        setNombre('Ana')
        setActivo(!activo)
        setUsuario('ana')
        setProducto({ id: 1, nombre: 'Teclado', precio: 49 })
        setItems([...items, 'uno'])
      }}
    >
      {JSON.stringify({ cuenta, nombre, activo, usuario, producto, items })}
    </button>
  )
}
