// Capítulo 1 · El tipo unknown vs any › unknown como alternativa segura
function obtenerDatoExterno(): unknown {
  return 'texto de fuera'
}

let dato: unknown = obtenerDatoExterno()

// Error: no puedes llamar métodos en unknown
// dato.toUpperCase()

// Primero verificas, luego usas
if (typeof dato === 'string') {
  console.log(dato.toUpperCase()) // TEXTO DE FUERA
}
