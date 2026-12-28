// Capítulo 2 · Índices de tipos (index signatures) › Record como alternativa más legible
type Traducciones = Record<string, string>

const mensajes: Traducciones = {
  ok: 'Operación completada',
  cancelar: 'Cancelar',
}

console.log(mensajes['ok'])
