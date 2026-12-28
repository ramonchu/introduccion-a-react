// Capítulo 8 · Cargar datos de una API
import { useEffect, useState } from 'react' // Añadido

interface Usuario {
  id: number
  name: string
  email: string
  phone: string
}

// Añadido: componente que da contexto al fragmento
export default function Ejemplo() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controlador = new AbortController()

    async function cargar() {
      try {
        const respuesta = await fetch(
          'https://jsonplaceholder.typicode.com/users',
          { signal: controlador.signal }
        )
        const datos: Usuario[] =
          await respuesta.json()
        setUsuarios(datos)
      } catch (err) {
        if (
          err instanceof Error &&
          err.name === 'AbortError'
        ) {
          // Petición cancelada — no es un error
          return
        }
        setError('Error al cargar')
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false)
        }
      }
    }

    cargar()

    return () => {
      controlador.abort()
    }
  }, [])

  // Añadido
  if (cargando) return <p>Cargando...</p>
  return <p>{error || `${usuarios.length} usuarios`}</p>
}
