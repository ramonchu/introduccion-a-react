// Capítulo 1 · Tipos unión › Funciones con tipos unión
function largo(val: string | number): number {
  if (typeof val === 'string') {
    return val.length
  }
  return val
}

console.log(largo('hola'))
console.log(largo(42))
