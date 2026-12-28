// Capítulo 1 · El tipo unknown vs any › El operador as (type assertion)
// Solo en el navegador: con npx tsx no existe document
const input = document.getElementById('mi-campo') as HTMLInputElement
console.log(input.value)
