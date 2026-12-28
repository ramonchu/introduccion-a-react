// Capítulo 14 · Repaso: fetch con useEffect
import { useState, useEffect } from 'react'

interface Post {
  id: number
  title: string
  body: string
}

function ListaPosts() {
  const [posts, setPosts] =
    useState<Post[]>([])
  const [cargando, setCargando] =
    useState(true)
  const [error, setError] =
    useState<string | null>(null)

  useEffect(() => {
    const controlador = new AbortController()

    async function cargar() {
      try {
        const res = await fetch(
          'https://jsonplaceholder.typicode.com/posts',
          { signal: controlador.signal }
        )
        if (!res.ok) {
          throw new Error(
            `HTTP ${res.status}`
          )
        }
        const datos: Post[] = await res.json()
        setPosts(datos)
      } catch (err) {
        if (
          err instanceof Error &&
          err.name === 'AbortError'
        ) return
        setError('Error al cargar posts')
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false)
        }
      }
    }

    cargar()
    return () => controlador.abort()
  }, [])

  if (cargando) return <p>Cargando...</p>
  if (error) return <p>{error}</p>

  return (
    <ul>
      {posts.map((p) => (
        <li key={p.id}>{p.title}</li>
      ))}
    </ul>
  )
}

export default ListaPosts // Añadido
