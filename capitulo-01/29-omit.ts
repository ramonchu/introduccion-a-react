// Capítulo 1 · Tipos de utilidad básicos › Omit — excluye propiedades
type Usuario = {
  id: number
  nombre: string
  email: string
  clave: string
}

// Al crear un usuario nuevo, el id lo asigna el servidor
// y la clave va encriptada por separado
type NuevoUsuario = Omit<Usuario, 'id' | 'clave'>

const formulario: NuevoUsuario = {
  nombre: 'Carlos',
  email: 'carlos@mail.com',
}

console.log(formulario)
