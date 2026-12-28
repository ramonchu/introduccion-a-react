// Capítulo 14 · Gestión de errores y reintentos › Reintentos automáticos
import { useQuery } from '@tanstack/react-query' // Añadido

// Añadido: la función que el fragmento da por supuesta y su componente
function obtenerDatosCriticos(): Promise<string> {
  return Promise.reject(new Error('Sin conexión'))
}

export default function Ejemplo() {
  const { isError, failureCount } = // Añadido
  useQuery({
    queryKey: ['datos-criticos'],
    queryFn: obtenerDatosCriticos,
    // Esta query no reintenta: falla a la primera
    retry: false,
  })

  return <p>{isError ? `Falla a la primera (${failureCount})` : 'Cargando...'}</p> // Añadido
}
