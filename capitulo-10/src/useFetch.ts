// Capítulo 10 · Hooks personalizados › Ejemplo 2: useFetch
import { useState, useEffect } from 'react'

interface EstadoFetch<T> {
  datos: T | null
  cargando: boolean
  error: string | null
}

function useFetch<T>(url: string): EstadoFetch<T> {
  const [datos, setDatos] = useState<T | null>(
    null
  )
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(
    null
  )

  useEffect(() => {
    let activo = true

    setCargando(true)
    setError(null)

    fetch(url)
      .then(res => {
        if (!res.ok) {
          throw new Error(
            `Error ${res.status}`
          )
        }
        return res.json() as Promise<T>
      })
      .then(json => {
        if (activo) setDatos(json)
      })
      .catch((err: unknown) => {
        if (activo) {
          setError(
            err instanceof Error
              ? err.message
              : 'Error desconocido'
          )
        }
      })
      .finally(() => {
        if (activo) setCargando(false)
      })

    return () => {
      activo = false
    }
  }, [url])

  return { datos, cargando, error }
}

export default useFetch
