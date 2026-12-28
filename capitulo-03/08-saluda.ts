// Capítulo 3 · Restricciones con extends
interface ConNombre {
  nombre: string
}

function saluda<T extends ConNombre>(
  cosa: T
): string {
  return `Hola, ${cosa.nombre}`
}

console.log(saluda({ nombre: "Ana", edad: 28 }))
console.log(saluda({ nombre: "Rex", raza: "L" }))
