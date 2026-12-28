// Capítulo 3 · Funciones genéricas
function primera<T>(arr: T[]): T | undefined {
  return arr[0]
}

const n = primera<number>([10, 20, 30])
const s = primera(["a", "b", "c"])

console.log(n)
console.log(s)
