// Capítulo 10 · useTransition: actualizaciones no urgentes › Ejemplo: buscador con lista grande
import { memo, useMemo, useState, useTransition } from 'react'

interface Articulo {
  id: number
  titulo: string
}

// Simulamos una lista grande
const articulos: Articulo[] = Array.from(
  { length: 10_000 },
  (_, i) => ({ id: i, titulo: `Artículo ${i + 1}` })
)

// memo: la lista no se vuelve a pintar con cada tecla
const ListaResultados = memo(function ListaResultados({
  resultados,
}: {
  resultados: Articulo[]
}) {
  return (
    <ul>
      {resultados.map((a) => (
        <li key={a.id}>{a.titulo}</li>
      ))}
    </ul>
  )
})

function Buscador() {
  const [texto, setTexto] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [isPending, startTransition] = useTransition()

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    // Actualización urgente: el campo refleja la tecla al instante
    setTexto(e.target.value)

    // Actualización no urgente: el filtrado puede esperar
    startTransition(() => {
      setBusqueda(e.target.value)
    })
  }

  const resultados = useMemo(
    () =>
      articulos.filter((a) =>
        a.titulo
          .toLowerCase()
          .includes(busqueda.toLowerCase())
      ),
    [busqueda]
  )

  return (
    <div>
      <input
        value={texto}
        onChange={handleChange}
        placeholder="Buscar artículos..."
      />
      {isPending && (
        <p style={{ color: 'gray' }}>
          Actualizando resultados...
        </p>
      )}
      <ListaResultados resultados={resultados} />
    </div>
  )
}

export default Buscador // Añadido
