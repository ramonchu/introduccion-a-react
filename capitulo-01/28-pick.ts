// Capítulo 1 · Tipos de utilidad básicos › Pick — selecciona propiedades
type Usuario = {
  id: number
  nombre: string
  email: string
  clave: string
}

// Para mostrar en una lista, solo necesitas id y nombre
type ResumenUsuario = Pick<Usuario, 'id' | 'nombre'>

const lista: ResumenUsuario[] = [
  { id: 1, nombre: 'Ana' },
  { id: 2, nombre: 'Luis' },
]

console.log(lista)
