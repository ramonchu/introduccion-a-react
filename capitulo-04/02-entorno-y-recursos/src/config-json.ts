// Capítulo 4 · Importar recursos estáticos › Ficheros JSON
// src/data/config.json contiene:
// {
//   "version": "2.1.0",
//   "nombreApp": "TaskFlow",
//   "maxReintentos": 3
// }

// src/config.ts
import config from './data/config.json'

// TypeScript sabe el tipo exacto del JSON
console.log(config.version)       // string
console.log(config.maxReintentos) // number
console.log(config.nombreApp)     // string

// Error: 'inexistente' no existe en el tipo
// console.log(config.inexistente)
