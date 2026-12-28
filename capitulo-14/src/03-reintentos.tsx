// Capítulo 14 · Gestión de errores y reintentos › Reintentos automáticos
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query' // Añadido

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Reintentar solo una vez
      retry: 1,
      // Esperar 2 segundos entre reintentos
      retryDelay: 2000,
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
