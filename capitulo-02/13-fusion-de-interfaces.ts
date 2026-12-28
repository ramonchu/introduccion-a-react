// Capítulo 2 · ¿type o interface? › Interfaces: pensadas para crecer
interface Configuracion {
  host: string
}

interface Configuracion {
  puerto: number
}

// Configuracion ahora tiene AMBAS propiedades
const config: Configuracion = {
  host: 'localhost',
  puerto: 3000,
}

console.log(config.host, config.puerto)
// Esto da error: identificador duplicado
// type Configuracion = { host: string }
// type Configuracion = { puerto: number }
