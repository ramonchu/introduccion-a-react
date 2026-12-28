// Capítulo 14 · useQuery en la práctica
// src/api/posts.ts
import cliente from './cliente'

export interface Post {
  id: number
  title: string
  body: string
  userId: number
}

export async function obtenerPosts():
  Promise<Post[]> {
  const { data } = await cliente.get<Post[]>(
    '/posts'
  )
  return data
}

// Añadido: aquí empieza lo del apartado «useMutation: crear y modificar datos»
// src/api/posts.ts (añadir al fichero)
export interface PostNuevo {
  title: string
  body: string
  userId: number
}

export async function crearPost(
  post: PostNuevo
): Promise<Post> {
  const { data } = await cliente.post<Post>(
    '/posts',
    post
  )
  return data
}

// Añadido: aquí empieza lo del apartado «Paginación y búsqueda»
// src/api/posts.ts (añadir al fichero)
export interface FiltrosPosts {
  pagina: number
  busqueda: string
}

export async function obtenerPostsPaginados(
  filtros: FiltrosPosts
): Promise<Post[]> {
  const { data } = await cliente.get<Post[]>(
    '/posts',
    {
      params: {
        _page: filtros.pagina,
        _limit: 10,
        q: filtros.busqueda || undefined,
      },
    }
  )
  return data
}

// Añadido: aquí empieza lo del apartado «useInfiniteQuery»
// src/api/posts.ts (añadir al fichero)
export interface PaginaPosts {
  posts: Post[]
  siguienteCursor: number | null
}

export async function obtenerPostsInfinitos(
  cursor: number
): Promise<PaginaPosts> {
  const { data } = await cliente.get<Post[]>(
    '/posts',
    {
      params: {
        _start: cursor,
        _limit: 10,
      },
    }
  )

  return {
    posts: data,
    // Si recibimos menos de 10, no hay más páginas
    siguienteCursor:
      data.length === 10 ? cursor + 10 : null,
  }
}
