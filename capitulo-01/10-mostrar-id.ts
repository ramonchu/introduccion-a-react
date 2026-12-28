// Capítulo 1 · Tipos unión › Funciones con tipos unión
function mostrarId(
  id: string | number
): string {
  return 'ID: ' + id
}

console.log(mostrarId('A-1'))
console.log(mostrarId(100))
