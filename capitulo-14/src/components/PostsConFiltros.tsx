// Capítulo 14 · Paginación y búsqueda
// src/components/PostsConFiltros.tsx
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
  obtenerPostsPaginados,
} from '../api/posts'

function PostsConFiltros() {
  const [pagina, setPagina] = useState(1)
  const [busqueda, setBusqueda] = useState('')

  const { data: posts, isLoading, isFetching, isError } =
    useQuery({
      queryKey: ['posts', { pagina, busqueda }],
      queryFn: () =>
        obtenerPostsPaginados({
          pagina,
          busqueda,
        }),
      placeholderData: (prev) => prev,
    })

  return (
    <div>
      <input
        type="search"
        placeholder="Buscar posts..."
        value={busqueda}
        onChange={(e) => {
          setBusqueda(e.target.value)
          setPagina(1)
        }}
      />

      {isFetching && !isLoading && (
        <span> Actualizando...</span>
      )}

      {isError && (
        <p role="alert">No se pudieron cargar los posts.</p>
      )}

      {isLoading ? (
        <p>Cargando...</p>
      ) : (
        <ul>
          {posts?.map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      )}

      <div>
        <button
          onClick={() =>
            setPagina((p) => Math.max(1, p - 1))
          }
          disabled={pagina === 1}
        >
          Anterior
        </button>
        <span> Página {pagina} </span>
        <button
          onClick={() =>
            setPagina((p) => p + 1)
          }
          disabled={
            !posts || posts.length < 10
          }
        >
          Siguiente
        </button>
      </div>
    </div>
  )
}

export default PostsConFiltros
