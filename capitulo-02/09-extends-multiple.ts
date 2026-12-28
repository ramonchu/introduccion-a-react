// Capítulo 2 · Extender interfaces
interface ConNombre {
  nombre: string
}

interface ConEmail {
  email: string
}

interface Contacto extends ConNombre, ConEmail {
  telefono: string
}

const contacto: Contacto = {
  nombre: "María",
  email: "maria@mail.com",
  telefono: "+34 611 222 333",
}

console.log(contacto.nombre, contacto.email)
