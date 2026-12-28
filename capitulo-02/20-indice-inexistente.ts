// Capítulo 2 · Índices de tipos (index signatures) › Cuándo evitar los índices
type Mapa = { [k: string]: number }
const datos: Mapa = { edad: 28 }

// TypeScript dice que esto es number, pero en runtime es undefined
const valor = datos['inexistente']
console.log(valor) // undefined — sorpresa en runtime
