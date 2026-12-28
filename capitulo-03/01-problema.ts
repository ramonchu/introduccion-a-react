// Capítulo 3 · El problema
function envuelveTexto(
  valor: string
): string[] {
  return [valor]
}

function envuelveNumero(
  valor: number
): number[] {
  return [valor]
}

console.log(envuelveTexto("hola"))
console.log(envuelveNumero(42))
