// Capítulo 2 · Interfaces
interface Usuario {
  nombre: string
  edad: number
}

const ana: Usuario = {
  nombre: "Ana",
  edad: 28,
}

console.log(ana.nombre, ana.edad)
