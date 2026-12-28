// Capítulo 3 · Genéricos con valor por defecto
type Contenedor<T = string> = {
  valor: T
  etiqueta: string
}

// Sin especificar T → usa string por defecto
const c1: Contenedor = {
  valor: 'texto de ejemplo',
  etiqueta: 'descripción',
}

// Especificando T explícitamente
const c2: Contenedor<number> = {
  valor: 42,
  etiqueta: 'cantidad',
}

console.log(c1.valor.toUpperCase()) // funciona: es string
console.log(c2.valor.toFixed(2))    // funciona: es number
