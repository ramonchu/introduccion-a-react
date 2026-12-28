// Capítulo 2 · Discriminated unions para modelar estados
// Forma peligrosa: estados imposibles son válidos
type EstadoPeligroso = {
  cargando: boolean
  datos: string[] | null
  error: string | null
}

// Este estado es contradictorio pero TypeScript no lo detecta:
const estado: EstadoPeligroso = {
  cargando: true,
  datos: ['algo'],   // ¿cargando Y con datos?
  error: 'falló',   // ¿cargando Y con error?
}
