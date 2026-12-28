// Capítulo 1 · Tipos literales y uniones de literales › Narrowing con type guards
type Circulo = { radio: number }
type Rectangulo = { ancho: number; alto: number }
type Figura = Circulo | Rectangulo

function area(figura: Figura): number {
  if ('radio' in figura) {
    // TypeScript sabe que es Circulo
    return Math.PI * figura.radio ** 2
  }
  // TypeScript sabe que es Rectangulo
  return figura.ancho * figura.alto
}

console.log(area({ radio: 5 }))
console.log(area({ ancho: 4, alto: 6 }))
