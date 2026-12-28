// Capítulo 4 · Variables de entorno en Vite › Acceder a las variables en el código
// true en desarrollo, false en producción
console.log(import.meta.env.DEV)

// true en producción, false en desarrollo
console.log(import.meta.env.PROD)

// 'development' o 'production'
console.log(import.meta.env.MODE)
