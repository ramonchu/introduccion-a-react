// Capítulo 3 · El problema
function envuelve(valor: any): any[] {
  return [valor]
}

const resultado = envuelve("hola")
// resultado es any[] — TypeScript no sabe
// que contiene strings
console.log(resultado[0].toUpperCase())
