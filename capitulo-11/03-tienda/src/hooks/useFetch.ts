// Capítulo 11 · Parámetros de URL › Cargar datos según el parámetro
// src/hooks/useFetch.ts
import { useState, useEffect } from 'react'

interface FetchState<T> {
  datos: T | null
  cargando: boolean
  error: string | null
}

export function useFetch<T>(url: string): FetchState<T> {
  const [datos, setDatos] = useState<T | null>(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Cancela la petición si el componente se
    // desmonta o si la url cambia antes de terminar
    const controller = new AbortController()

    setCargando(true)
    setError(null)

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Error ${res.status}`)
        }
        return res.json() as Promise<T>
      })
      .then((json) => {
        setDatos(json)
        setCargando(false)
      })
      .catch((err: Error) => {
        if (err.name !== 'AbortError') {
          setError(err.message)
          setCargando(false)
        }
      })

    return () => controller.abort()
  }, [url]) // La url es la dependencia clave

  return { datos, cargando, error }
}
