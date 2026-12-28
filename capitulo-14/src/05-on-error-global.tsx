// Capítulo 14 · Gestión de errores y reintentos › onError global en QueryClient
import { QueryClientProvider, useQuery } from '@tanstack/react-query' // Añadido
// src/main.tsx
import { QueryClient, QueryCache } from '@tanstack/react-query'

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      // Aquí puedes conectar tu sistema
      // de notificaciones (toast, snackbar...)
      console.error(
        `Error en query ${String(query.queryKey)}:`,
        error.message
      )
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
})

// Añadido: una consulta que falla, para ver el efecto de la configuración
function ConsultaQueFalla() {
  const { failureCount, isError } = useQuery({
    queryKey: ['falla'],
    queryFn: (): Promise<string> => Promise.reject(new Error('Sin conexión')),
  })
  return <p>Fallos: {failureCount}. {isError ? 'Se rinde.' : 'Reintentando...'}</p>
}

export default function Ejemplo() {
  return (
    <QueryClientProvider client={queryClient}>
      <ConsultaQueFalla />
    </QueryClientProvider>
  )
}
