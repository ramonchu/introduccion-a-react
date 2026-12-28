// Capítulo 1 · Tipos de utilidad básicos › Readonly — sin modificaciones
type Punto = { x: number; y: number }

const origen: Readonly<Punto> = { x: 0, y: 0 }

// Error: no se puede asignar a 'x' porque es de solo lectura
// origen.x = 10

console.log(origen.x, origen.y)
