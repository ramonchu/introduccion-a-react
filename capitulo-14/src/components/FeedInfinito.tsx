// Capítulo 14 · Scroll infinito con useInfiniteQuery › useInfiniteQuery
// src/components/FeedInfinito.tsx
import { useRef, useEffect } from 'react'
import {
  useInfiniteQuery,
} from '@tanstack/react-query'
import { obtenerPostsInfinitos } from '../api/posts'

function FeedInfinito() {
  const centinela = useRef<HTMLDivElement>(null)

  const {
    data,
    isLoading,
    isError,
    isFetchNextPageError,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useInfiniteQuery({
    queryKey: ['posts', 'infinito'],
    // pageParam empieza en 0 y lo actualiza
    // getNextPageParam en cada llamada
    queryFn: ({ pageParam }) =>
      obtenerPostsInfinitos(pageParam),
    initialPageParam: 0,
    getNextPageParam: (ultimaPagina) =>
      ultimaPagina.siguienteCursor,
  })

  // IntersectionObserver: cuando el div centinela
  // entra en el viewport, pide la siguiente página
  useEffect(() => {
    const elemento = centinela.current
    if (!elemento) return

    const observer = new IntersectionObserver(
      (entradas) => {
        if (
          entradas[0].isIntersecting &&
          hasNextPage &&
          !isFetchingNextPage &&
          !isFetchNextPageError
        ) {
          fetchNextPage()
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(elemento)
    return () => observer.disconnect()
  }, [
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
  ])

  if (isLoading) return <p>Cargando feed...</p>
  // Solo si falla la primera página: no hay nada que mostrar
  if (isError && !data) {
    return <p role="alert">No se pudo cargar el feed.</p>
  }

  return (
    <div>
      {/* data.pages es un array de páginas;
          cada página tiene su array de posts */}
      {data?.pages.map((pagina, i) => (
        <div key={i}>
          {pagina.posts.map((post) => (
            <article
              key={post.id}
              style={{
                borderBottom: '1px solid #eee',
                padding: '1rem 0',
              }}
            >
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </article>
          ))}
        </div>
      ))}

      {/* El div centinela es el disparador.
          Cuando entra en pantalla, carga más */}
      <div ref={centinela} style={{ height: 1 }} />

      {isFetchNextPageError && (
        <p role="alert">
          No se pudieron cargar más posts.{' '}
          <button onClick={() => fetchNextPage()}>
            Reintentar
          </button>
        </p>
      )}

      {isFetchingNextPage && (
        <p style={{ textAlign: 'center' }}>
          Cargando más...
        </p>
      )}

      {!hasNextPage && !isLoading && !isFetchNextPageError && (
        <p style={{ textAlign: 'center', color: '#888' }}>
          Has llegado al final.
        </p>
      )}
    </div>
  )
}

export default FeedInfinito
