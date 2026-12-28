// Capítulo 1 · Tipos literales y uniones de literales › El operador satisfies
type Paleta = Record<string, string | string[]>

const colores = {
  rojo: '#ff0000',
  verde: '#00ff00',
  multicolor: ['#ff0000', '#00ff00', '#0000ff'],
} satisfies Paleta

// Funciona: TypeScript sabe que 'rojo' es string
console.log(colores.rojo.toUpperCase())

// Funciona: TypeScript sabe que 'multicolor' es string[]
console.log(colores.multicolor.length)
