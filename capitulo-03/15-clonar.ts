// Capítulo 3 · Genéricos con restricciones avanzadas › Restringir a objetos
function clonar<T extends object>(obj: T): T {
  return { ...obj }
}

const usuario = clonar({ nombre: 'Ana', edad: 28 })
console.log(usuario.nombre)

// Error: string no satisface 'extends object'
// const texto = clonar('hola')
