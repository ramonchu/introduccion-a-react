// Capítulo 8 · Cargar datos de una API
import { useState, useEffect } from 'react'

interface Usuario {
  id: number
  name: string
  email: string
  phone: string
}

function ListaUsuarios() {
  const [usuarios, setUsuarios] =
    useState<Usuario[]>([])
  const [cargando, setCargando] =
    useState(true)
  const [error, setError] =
    useState<string | null>(null)

  useEffect(() => {
    async function cargarUsuarios() {
      try {
        const respuesta = await fetch(
          'https://jsonplaceholder.typicode.com/users'
        )
        if (!respuesta.ok) {
          throw new Error(
            `Error HTTP: ${respuesta.status}`
          )
        }
        const datos: Usuario[] =
          await respuesta.json()
        setUsuarios(datos)
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Error desconocido'
        )
      } finally {
        setCargando(false)
      }
    }

    cargarUsuarios()
  }, [])

  if (cargando) {
    return <p>Cargando usuarios...</p>
  }

  if (error) {
    return <p>Error: {error}</p>
  }

  return (
    <ul>
      {usuarios.map((u) => (
        <li key={u.id}>
          <strong>{u.name}</strong>
          {' — '}
          {u.email}
        </li>
      ))}
    </ul>
  )
}

export default ListaUsuarios // Añadido
