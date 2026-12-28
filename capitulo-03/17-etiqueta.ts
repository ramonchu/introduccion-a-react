// Capítulo 3 · Genéricos con restricciones avanzadas › Múltiples restricciones
type ConId = { id: number }
type ConNombre = { nombre: string }

function etiqueta<T extends ConId & ConNombre>(
  item: T
): string {
  return `#${item.id} — ${item.nombre}`
}

console.log(etiqueta({ id: 5, nombre: 'Ana', rol: 'admin' }))
