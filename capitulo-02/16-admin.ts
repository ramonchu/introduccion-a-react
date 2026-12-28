// Capítulo 2 · ¿type o interface? › Intersección de tipos para componer modelos
interface Usuario {
  id: number
  nombre: string
  email: string
}

type Admin = Usuario & {
  permisos: string[]
  nivelAcceso: number
}

const superAdmin: Admin = {
  id: 1,
  nombre: 'Elena',
  email: 'elena@empresa.com',
  permisos: ['crear', 'eliminar', 'editar'],
  nivelAcceso: 99,
}

console.log(superAdmin.nombre, superAdmin.permisos)
