// Capítulo 1 · Tipos literales y uniones de literales
type Direccion = 'norte' | 'sur' | 'este' | 'oeste'

let siguiente: Direccion = 'norte'
siguiente = 'sur'

// Error: 'diagonal' no es asignable a Direccion
// siguiente = 'diagonal'

console.log(siguiente)
