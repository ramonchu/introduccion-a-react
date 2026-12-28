// Capítulo 14 · useMutation: crear y modificar datos › Actualizaciones optimistas
// src/components/FormularioPostOptimista.tsx
import { useState } from 'react'
import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import { crearPost, type Post, type PostNuevo } from '../api/posts'

function FormularioPostOptimista() {
  const [titulo, setTitulo] = useState('')
  const [cuerpo, setCuerpo] = useState('')

  const queryClient = useQueryClient()

  const mutacion = useMutation({
    mutationFn: crearPost,

    // 1. Antes de la petición: actualizar la caché ya
    onMutate: async (postNuevo: PostNuevo) => {
      // Cancelar cualquier revalidación en curso
      // para que no sobreescriba nuestro cambio
      await queryClient.cancelQueries({
        queryKey: ['posts'],
      })

      // Guardar el estado actual de la caché
      // por si hay que deshacer
      const postsAnteriores =
        queryClient.getQueryData<Post[]>(['posts'])

      // Insertar el post optimista en la caché
      const postOptimista: Post = {
        id: Date.now(), // id temporal
        title: postNuevo.title,
        body: postNuevo.body,
        userId: postNuevo.userId,
      }

      queryClient.setQueryData<Post[]>(
        ['posts'],
        (anterior) =>
          anterior
            ? [postOptimista, ...anterior]
            : [postOptimista]
      )

      // Devolver el estado anterior
      // para poder recuperarlo en onError
      return { postsAnteriores }
    },

    // 2. Si el servidor falla: deshacer el cambio
    onError: (_err, _variables, guardado) => {
      if (guardado?.postsAnteriores) {
        queryClient.setQueryData(
          ['posts'],
          guardado.postsAnteriores
        )
      } else {
        // No había lista en caché: se quita la que
        // solo contiene el post optimista
        queryClient.removeQueries({
          queryKey: ['posts'],
          exact: true,
        })
      }
    },

    // 3. Siempre al terminar: revalidar para
    //    sincronizar con el estado real del servidor
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ['posts'],
      })
    },
  })

  function handleSubmit(
    e: React.SubmitEvent<HTMLFormElement>
  ) {
    e.preventDefault()
    mutacion.mutate({
      title: titulo,
      body: cuerpo,
      userId: 1,
    })
    setTitulo('')
    setCuerpo('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="titulo">Título</label>
        <input
          id="titulo"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="cuerpo">Cuerpo</label>
        <textarea
          id="cuerpo"
          value={cuerpo}
          onChange={(e) => setCuerpo(e.target.value)}
          required
        />
      </div>

      {mutacion.isError && (
        <p style={{ color: 'red' }}>
          Error al guardar. Los cambios han sido revertidos.
        </p>
      )}

      <button
        type="submit"
        disabled={mutacion.isPending}
      >
        {mutacion.isPending ? 'Guardando...' : 'Crear post'}
      </button>
    </form>
  )
}

export default FormularioPostOptimista
