// Capítulo 2 · ¿type o interface? › La regla práctica en proyectos React
// Props de componente → type
type BotonProps = {
  texto: string
  onClick: () => void
  variante?: 'primario' | 'secundario'
  deshabilitado?: boolean
}

// Modelo de dominio → interface
interface Usuario {
  id: number
  nombre: string
  email: string
}
