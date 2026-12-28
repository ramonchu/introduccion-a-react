// Capítulo 2 · Propiedades opcionales
interface Perfil {
  nombre: string
  email: string
  telefono?: string
}

const perfil1: Perfil = {
  nombre: "Carlos",
  email: "carlos@mail.com",
  telefono: "+34 600 123 456",
}

const perfil2: Perfil = {
  nombre: "Laura",
  email: "laura@mail.com",
}

console.log(perfil1.telefono)
console.log(perfil2.telefono) // undefined
