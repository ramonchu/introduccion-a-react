// Capítulo 2 · Propiedades opcionales
interface Perfil {
  nombre: string
  email: string
  telefono?: string
}

function llamar(perfil: Perfil): void {
  if (perfil.telefono) {
    console.log(`Llamando a ${perfil.telefono}`)
  } else {
    console.log("No tiene teléfono")
  }
}

llamar({ nombre: "Ana", email: "a@b.com" })
