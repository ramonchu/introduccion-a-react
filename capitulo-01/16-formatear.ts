// Capítulo 1 · Tipos literales y uniones de literales › Narrowing con type guards
function formatear(valor: string | number): string {
  if (typeof valor === 'string') {
    // Aquí TypeScript sabe que valor es string
    return valor.toUpperCase()
  }
  // Aquí sabe que es number
  return valor.toFixed(2)
}

console.log(formatear('hola'))   // HOLA
console.log(formatear(3.14159)) // 3.14
