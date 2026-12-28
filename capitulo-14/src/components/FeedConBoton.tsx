// Capítulo 14 · Scroll infinito con useInfiniteQuery › useInfiniteQuery
// Añadido: el feed anterior, con el botón en lugar del centinela
import { useInfiniteQuery } from '@tanstack/react-query'
import { obtenerPostsInfinitos } from '../api/posts'

export default function FeedConBoton() {
  const { data, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ['posts', 'infinito'],
      // pageParam empieza en 0 y lo actualiza
      // getNextPageParam en cada llamada
      queryFn: ({ pageParam }) =>
        obtenerPostsInfinitos(pageParam),
      initialPageParam: 0,
      getNextPageParam: (ultimaPagina) =>
        ultimaPagina.siguienteCursor,
    }) // Añadido

  return (
    <div>
      {data?.pages.map((pagina) =>
        pagina.posts.map((post) => <h3 key={post.id}>{post.title}</h3>)
      )}
      {hasNextPage && (
        <button
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
        >
          {isFetchingNextPage
            ? 'Cargando...'
            : 'Cargar más'}
        </button>
      )}
    </div>
  )
} // Añadido
