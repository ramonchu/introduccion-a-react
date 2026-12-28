// Capítulo 2 · Extender interfaces
interface Animal {
  nombre: string
  edad: number
}

interface Perro extends Animal {
  raza: string
}

const rex: Perro = {
  nombre: "Rex",
  edad: 5,
  raza: "Pastor alemán",
}

console.log(`${rex.nombre} es un ${rex.raza}`)
