// Capítulo 1 · Tipos de utilidad básicos › Required — todo obligatorio
type ConfiguracionOpcional = {
  host?: string
  puerto?: number
  debug?: boolean
}

// Para el arranque final, todos los campos son obligatorios
type ConfiguracionCompleta = Required<ConfiguracionOpcional>

const config: ConfiguracionCompleta = {
  host: 'localhost',
  puerto: 3000,
  debug: false,
}

console.log(config.host)
