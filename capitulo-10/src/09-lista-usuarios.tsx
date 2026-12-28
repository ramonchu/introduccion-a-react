// Capítulo 10 · Hooks personalizados › Ejemplo 2: useFetch
import useFetch from './useFetch'

interface Usuario {
  id: number
  name: string
  email: string
}

function ListaUsuarios() {
  const { datos, cargando, error } =
    useFetch<Usuario[]>(
      'https://jsonplaceholder.typicode.com/users'
    )

  if (cargando) return <p>Cargando...</p>
  if (error) return <p>Error: {error}</p>
  if (!datos) return null

  return (
    <ul>
      {datos.map(u => (
        <li key={u.id}>
          {u.name} — {u.email}
        </li>
      ))}
    </ul>
  )
}

export default ListaUsuarios // Añadido
