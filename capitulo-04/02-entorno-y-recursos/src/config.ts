// Capítulo 4 · Variables de entorno en Vite › Acceder a las variables en el código
// src/config.ts
const apiUrl = import.meta.env.VITE_API_URL
const appName = import.meta.env.VITE_APP_NOMBRE

console.log(apiUrl)   // http://localhost:4000/api
console.log(appName)  // Mi Aplicación
