// Capítulo 1 · Tipos literales y uniones de literales › El operador satisfies
type Paleta = Record<string, string | string[]> // claves dinámicas, ver cap. 2

// Con anotación normal, TypeScript ve string | string[]
const colores: Paleta = {
  rojo: '#ff0000',
  verde: '#00ff00',
  multicolor: ['#ff0000', '#00ff00', '#0000ff'],
}

// Error: 'string | string[]' no tiene toUpperCase()
// colores.rojo.toUpperCase()
