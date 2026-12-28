// Capítulo 2 · Objetos con tipos en línea
function saludar(
  persona: { nombre: string; edad: number }
): string {
  return `Hola, ${persona.nombre}`
}

const msg = saludar({ nombre: "Luis", edad: 32 })
console.log(msg)
