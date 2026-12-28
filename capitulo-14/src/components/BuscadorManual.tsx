// Capítulo 14 · Gestión de errores y reintentos › enabled: queries que no se lanzan solas
// src/components/BuscadorManual.tsx
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { obtenerPostsPaginados } from '../api/posts'

function BuscadorManual() {
  const [termino, setTermino] = useState('')
  const [busquedaActiva, setBusquedaActiva] =
    useState('')

  const {
    data: resultados,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['busqueda', busquedaActiva],
    queryFn: () =>
      obtenerPostsPaginados({
        pagina: 1,
        busqueda: busquedaActiva,
      }),
    // Solo se lanza si hay texto en la búsqueda
    enabled: busquedaActiva.length > 0,
  })

  function handleBuscar() {
    setBusquedaActiva(termino)
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <input
          type="search"
          value={termino}
          onChange={(e) => setTermino(e.target.value)}
          placeholder="Escribe y pulsa Buscar"
        />
        <button
          onClick={handleBuscar}
          disabled={!termino.trim()}
        >
          Buscar
        </button>
      </div>

      {isLoading && <p>Buscando...</p>}

      {isError && (
        <div>
          <p>Error al buscar. Inténtalo de nuevo.</p>
          <button onClick={() => refetch()}>
            Reintentar
          </button>
        </div>
      )}

      {resultados && resultados.length === 0 && (
        <p>Sin resultados para "{busquedaActiva}".</p>
      )}

      {resultados && resultados.length > 0 && (
        <ul>
          {resultados.map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default BuscadorManual
