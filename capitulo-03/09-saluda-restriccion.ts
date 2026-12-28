// Capítulo 3 · Restricciones con extends
interface ConNombre {
  nombre: string
}

function saluda<T extends ConNombre>(
  cosa: T
): string {
  return `Hola, ${cosa.nombre}`
}

// Error: falta la propiedad 'nombre'
// saluda({})

// Esto sí funciona
console.log(saluda({ nombre: "Carlos" }))
