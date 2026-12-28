// Capítulo 1 · El tipo unknown vs any › Parsear JSON de forma segura
function parsearSeguro(texto: string): unknown {
  try {
    return JSON.parse(texto)
  } catch {
    return null
  }
}

const resultado = parsearSeguro('{"nombre":"Ana","edad":28}')

if (
  typeof resultado === 'object' &&
  resultado !== null &&
  'nombre' in resultado &&
  typeof resultado.nombre === 'string'
) {
  // Aquí TypeScript ya sabe que 'nombre' es un string
  console.log(resultado.nombre.toUpperCase()) // ANA
}
