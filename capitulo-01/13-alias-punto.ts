// Capítulo 1 · Alias de tipo
type Punto = {
  x: number
  y: number
}

let origen: Punto = { x: 0, y: 0 }
let destino: Punto = { x: 10, y: 5 }

console.log(origen.x, origen.y)
console.log(destino.x, destino.y)
