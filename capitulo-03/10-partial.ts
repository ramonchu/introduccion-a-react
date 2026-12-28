// Capítulo 3 · Tipos de utilidad › Partial
interface Tarea {
  titulo: string
  completada: boolean
  prioridad: number
}

function actualizar(
  tarea: Tarea,
  cambios: Partial<Tarea>
): Tarea {
  return { ...tarea, ...cambios }
}

const t: Tarea = {
  titulo: "Comprar pan",
  completada: false,
  prioridad: 1,
}

const t2 = actualizar(t, { completada: true })
console.log(t2.titulo, t2.completada)
// Esto es lo que Partial genera internamente
interface TareaParcial {
  titulo?: string
  completada?: boolean
  prioridad?: number
}
