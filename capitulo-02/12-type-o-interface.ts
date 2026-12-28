// Capítulo 2 · ¿type o interface?
// Interface: forma de objeto
interface Direccion {
  calle: string
  ciudad: string
  codigoPostal: string
}

// Type: unión de valores
type Estado = "activo" | "inactivo" | "pendiente"

// Type: alias para un tipo complejo
type Respuesta = string | number | boolean
