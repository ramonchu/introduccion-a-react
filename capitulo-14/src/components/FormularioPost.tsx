// Capítulo 14 · useMutation: crear y modificar datos
// src/components/FormularioPost.tsx
import { useState } from 'react'
import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import { crearPost } from '../api/posts'

function FormularioPost() {
  const [titulo, setTitulo] = useState('')
  const [cuerpo, setCuerpo] = useState('')

  const queryClient = useQueryClient()

  const mutacion = useMutation({
    mutationFn: crearPost,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['posts'],
      })
      setTitulo('')
      setCuerpo('')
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
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="titulo">Título</label>
        <input
          id="titulo"
          value={titulo}
          onChange={(e) =>
            setTitulo(e.target.value)
          }
          required
        />
      </div>
      <div>
        <label htmlFor="cuerpo">Cuerpo</label>
        <textarea
          id="cuerpo"
          value={cuerpo}
          onChange={(e) =>
            setCuerpo(e.target.value)
          }
          required
        />
      </div>

      {mutacion.isError && (
        <p style={{ color: 'red' }}>
          Error al crear el post.
          Inténtalo de nuevo.
        </p>
      )}

      <button
        type="submit"
        disabled={mutacion.isPending}
      >
        {mutacion.isPending
          ? 'Guardando...'
          : 'Crear post'}
      </button>
    </form>
  )
}

export default FormularioPost
