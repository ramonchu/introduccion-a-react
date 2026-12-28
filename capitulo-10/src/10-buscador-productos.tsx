// Capítulo 10 · Hooks personalizados › Ejemplo 3: useDebounce
import { useState } from 'react'
import useDebounce from './useDebounce'
import useFetch from './useFetch'

interface Resultado {
  id: number
  title: string
}

// La API devuelve un objeto con la lista dentro
interface Respuesta {
  products: Resultado[]
}

function BuscadorProductos() {
  const [texto, setTexto] = useState('')

  // El valor retrasado solo cambia cuando el usuario
  // deja de escribir durante 400 ms
  const busqueda = useDebounce(texto, 400)

  // La URL solo cambia cuando cambia `busqueda`,
  // así que useFetch solo lanza una petición entonces
  const { datos, cargando } = useFetch<Respuesta>(
    'https://dummyjson.com/products/search?q='
      + encodeURIComponent(busqueda)
  )

  return (
    <div>
      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="phone, laptop..."
      />
      {cargando && <p>Buscando...</p>}
      <ul>
        {datos?.products.map((r) => (
          <li key={r.id}>{r.title}</li>
        ))}
      </ul>
    </div>
  )
}

export default BuscadorProductos // Añadido
