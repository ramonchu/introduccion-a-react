// Capítulo 3 · Funciones genéricas
function envuelve<T>(valor: T): T[] {
  return [valor]
}

const textos = envuelve("hola")
const nums = envuelve(42)

console.log(textos[0].toUpperCase())
console.log(nums[0].toFixed(2))
