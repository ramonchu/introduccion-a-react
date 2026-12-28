// Capítulo 8 · Cargar datos de una API › StrictMode y los efectos
import { useEffect, useState } from 'react' // Añadido

// Añadido: componente que da contexto al fragmento
const url = 'https://jsonplaceholder.typicode.com/users'

export default function Ejemplo() {
  const [datos, setDatos] = useState<unknown[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    const controlador = new AbortController()

    async function cargar() {
      try {
        const respuesta = await fetch(url, {
          signal: controlador.signal,
        })
        const datos = await respuesta.json()
        setDatos(datos)
      } catch (err) {
        if (controlador.signal.aborted) {
          return // cancelación normal, no es un error
        }
        setError('Error al cargar')
      }
    }

    cargar()
    return () => controlador.abort()
  }, [])

  return <p>{error || `${datos.length} usuarios`}</p> // Añadido
}
