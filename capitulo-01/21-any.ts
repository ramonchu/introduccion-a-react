// Capítulo 1 · El tipo unknown vs any
function obtenerDatoExterno(): any {
  return 'texto de fuera'
}

let dato: any = obtenerDatoExterno()

// TypeScript no protesta, aunque esto explote en runtime
dato.metodoQueNoExiste()
dato.propiedad.anidada.inexistente
