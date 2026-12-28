// Capítulo 3 · Tipos utilitarios personalizados con genéricos › El tipo ApiResponse
type ApiResponse<T> = {
  datos: T
  exito: boolean
  mensaje: string
}

interface Usuario {
  id: number
  nombre: string
}

interface Producto {
  id: number
  nombre: string
  precio: number
}

// Respuesta con un solo usuario
const respuestaUsuario: ApiResponse<Usuario> = {
  datos: { id: 1, nombre: 'Ana' },
  exito: true,
  mensaje: 'Usuario encontrado',
}

// Respuesta con array de productos
const respuestaProductos: ApiResponse<Producto[]> = {
  datos: [
    { id: 10, nombre: 'Teclado', precio: 45 },
    { id: 11, nombre: 'Ratón', precio: 25 },
  ],
  exito: true,
  mensaje: '2 productos encontrados',
}

console.log(respuestaUsuario.datos.nombre)
console.log(respuestaProductos.datos.length)
