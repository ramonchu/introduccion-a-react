// Capítulo 14 · Gestión de errores y reintentos › Componente con Reintentar explícito
// src/components/PostsConReintentar.tsx
import { useQuery } from '@tanstack/react-query'
import { obtenerPosts } from '../api/posts'

function PostsConReintentar() {
  const {
    data: posts,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['posts'],
    queryFn: obtenerPosts,
    // Sin reintentos automáticos: si falla, falla
    retry: false,
  })

  if (isLoading) return <p>Cargando posts...</p>

  if (isError) {
    return (
      <div role="alert">
        <p>
          No se pudieron cargar los posts:{' '}
          {error instanceof Error
            ? error.message
            : 'Error desconocido'}
        </p>
        <button onClick={() => refetch()}>
          Reintentar
        </button>
      </div>
    )
  }

  return (
    <ul>
      {posts?.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  )
}

export default PostsConReintentar
