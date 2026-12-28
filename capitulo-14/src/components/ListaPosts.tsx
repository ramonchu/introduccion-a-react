// Capítulo 14 · useQuery en la práctica
// src/components/ListaPosts.tsx
import { useQuery } from '@tanstack/react-query'
import { obtenerPosts } from '../api/posts'

function ListaPosts() {
  const {
    data: posts,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['posts'],
    queryFn: obtenerPosts,
  })

  if (isLoading) {
    return <p>Cargando posts...</p>
  }

  if (isError) {
    return (
      <p>
        Error:{' '}
        {error instanceof Error
          ? error.message
          : 'Error desconocido'}
      </p>
    )
  }

  return (
    <ul>
      {posts?.map((post) => (
        <li key={post.id}>
          <strong>{post.title}</strong>
        </li>
      ))}
    </ul>
  )
}

export default ListaPosts
