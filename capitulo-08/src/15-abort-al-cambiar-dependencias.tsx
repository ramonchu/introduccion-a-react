// Capítulo 8 · Errores frecuentes con useEffect › Olvidar el AbortController al cambiar dependencias
import { useEffect, useState } from 'react' // Añadido

// Escenario problemático sin AbortController:
// 1. Usuario solicita página 1 → petición lenta en vuelo
// 2. Usuario solicita página 2 → petición rápida, llega primero
// 3. Llega la respuesta de página 2 → se muestra página 2
// 4. Llega la respuesta de página 1 → ¡sobrescribe página 2!

// Añadido: componente que da contexto al fragmento
export default function Ejemplo() {
  const [pagina, setPagina] = useState(1)
  const [posts, setPosts] = useState<string[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    const controlador = new AbortController()

    async function cargar() {
      try {
        const r = await fetch(`/api/posts?page=${pagina}`, {
          signal: controlador.signal,
        })
        const datos = await r.json()
        setPosts(datos)
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return
        setError('Error al cargar')
      }
    }

    cargar()
    return () => controlador.abort()
  }, [pagina])

  // Añadido
  return (
    <>
      <button onClick={() => setPagina(pagina + 1)}>Página {pagina}</button>
      <p>{error || posts.join(', ')}</p>
    </>
  )
}
