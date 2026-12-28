// Capítulo 2 · Índices de tipos (index signatures)
type Traducciones = {
  [clave: string]: string
}

const textos: Traducciones = {
  bienvenida: 'Bienvenido a la aplicación',
  cerrarSesion: 'Cerrar sesión',
  error404: 'Página no encontrada',
}

console.log(textos['bienvenida'])
console.log(textos['cerrarSesion'])
