// Capítulo 8 · Peticiones con debounce › Ejemplo completo: buscador de usuarios
import { useState, useEffect } from 'react'

interface Usuario {
  id: number
  name: string
  email: string
}

function BuscadorUsuarios() {
  const [busqueda, setBusqueda] = useState('')
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!busqueda.trim()) {
      setUsuarios([])
      setCargando(false)
      setError(null)
      return
    }

    const controlador = new AbortController()
    setCargando(true)
    setError(null)

    const timer = setTimeout(async () => {
      try {
        const respuesta = await fetch(
          'https://jsonplaceholder.typicode.com/users?q='
            + encodeURIComponent(busqueda),
          { signal: controlador.signal }
        )
        if (!respuesta.ok) {
          throw new Error(`Error ${respuesta.status}`)
        }
        const datos: Usuario[] = await respuesta.json()
        setUsuarios(datos)
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return
        }
        setError('Error al buscar usuarios')
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false)
        }
      }
    }, 400)

    return () => {
      clearTimeout(timer)
      controlador.abort()
    }
  }, [busqueda])

  return (
    <div>
      <input
        type="search"
        value={busqueda}
        onChange={e => setBusqueda(e.target.value)}
        placeholder="Buscar usuarios..."
      />

      {cargando && <p>Buscando...</p>}
      {error && <p>Error: {error}</p>}

      <ul>
        {usuarios.map(u => (
          <li key={u.id}>
            <strong>{u.name}</strong> — {u.email}
          </li>
        ))}
      </ul>

      {!cargando &&
        !error &&
        busqueda.trim() &&
        usuarios.length === 0 && (
          <p>No se encontraron usuarios.</p>
        )}
    </div>
  )
}

export default BuscadorUsuarios // Añadido
