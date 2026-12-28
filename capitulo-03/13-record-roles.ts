// Capítulo 3 · Tipos de utilidad › Record
type Rol = "admin" | "editor" | "lector"

const permisos: Record<Rol, boolean> = {
  admin: true,
  editor: true,
  lector: false,
}

console.log(permisos.admin)
console.log(permisos.lector)
