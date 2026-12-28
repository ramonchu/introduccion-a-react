// Capítulo 1 · Tipos de utilidad básicos › Partial — todo opcional
type Usuario = {
  nombre: string
  email: string
  edad: number
}

// Solo pasas los campos que quieres cambiar
function actualizarUsuario(
  usuario: Usuario,
  cambios: Partial<Usuario>
): Usuario {
  return { ...usuario, ...cambios }
}

const ana: Usuario = {
  nombre: 'Ana',
  email: 'ana@mail.com',
  edad: 28,
}

const anaActualizada = actualizarUsuario(ana, { edad: 29 })
console.log(anaActualizada)
