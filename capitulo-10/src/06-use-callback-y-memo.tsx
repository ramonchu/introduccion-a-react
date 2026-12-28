// Capítulo 10 · useCallback: funciones estables › Ejemplo con React.memo
import {
  useState,
  useCallback,
  memo, useMemo
} from 'react'

interface Producto {
  id: number
  nombre: string
}

type Props = {
  productos: Producto[]
  onAnadir: (id: number) => void
}

const ListaProductos = memo(
  function ListaProductos({
    productos,
    onAnadir
  }: Props) {
    console.log('Renderiza ListaProductos')
    return (
      <ul>
        {productos.map(p => (
          <li key={p.id}>
            {p.nombre}
            <button onClick={() => onAnadir(p.id)}>
              Añadir
            </button>
          </li>
        ))}
      </ul>
    )
  }
)

function Tienda() {
  const [contador, setContador] = useState(0)
  const [carrito, setCarrito] = useState<
    number[]
  >([])

  const productos = useMemo<Producto[]>(() => [
    { id: 1, nombre: 'Teclado' },
    { id: 2, nombre: 'Ratón' },
  ], [])

  const handleAnadir = useCallback(
    (id: number) => {
      setCarrito(prev => [...prev, id])
    },
    []
  )

  return (
    <>
      <button
        onClick={() =>
          setContador(c => c + 1)
        }
      >
        Contador: {contador}
      </button>
      <p>En el carrito: {carrito.length}</p>
      <ListaProductos
        productos={productos}
        onAnadir={handleAnadir}
      />
    </>
  )
}

export default Tienda // Añadido
