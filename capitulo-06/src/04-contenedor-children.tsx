// Capítulo 6 · Composición con children
import { Tarjeta } from './01-tarjeta' // Añadido
import { type ReactNode } from "react"

type ContenedorProps = {
  children: ReactNode
  titulo?: string
}

function Contenedor({ children, titulo }: ContenedorProps) {
  return (
    <section className="contenedor">
      {titulo && <h2 className="contenedor__titulo">{titulo}</h2>}
      <div className="contenedor__cuerpo">{children}</div>
    </section>
  )
}

// Añadido: componente que da contexto a los dos usos
export default function Ejemplo() {
  return (
    <>
      <Contenedor titulo="Bienvenida">
        <p>Hola, bienvenido a la aplicación.</p>
        <button>Comenzar</button>
      </Contenedor>

      <Contenedor>
        <Tarjeta titulo="React" descripcion="Librería UI" />
        <Tarjeta titulo="Vite" descripcion="Bundler rápido" />
      </Contenedor>
    </>
  )
} // Añadido
