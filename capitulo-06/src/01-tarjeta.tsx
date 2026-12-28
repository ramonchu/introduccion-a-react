// Capítulo 6 · Props: datos de entrada
type TarjetaProps = {
  titulo: string
  descripcion: string
}

function Tarjeta({ titulo, descripcion }: TarjetaProps) {
  return (
    <div className="tarjeta">
      <h2>{titulo}</h2>
      <p>{descripcion}</p>
    </div>
  )
}
// Añadido: aquí empieza el segundo bloque del apartado
function App() {
  return (
    <main>
      <Tarjeta
        titulo="React"
        descripcion="Librería para interfaces de usuario"
      />
      <Tarjeta
        titulo="TypeScript"
        descripcion="JavaScript con tipos estáticos"
      />
      <Tarjeta
        titulo="Vite"
        descripcion="Bundler ultrarrápido para desarrollo"
      />
    </main>
  )
}

// Añadido: componente que da contexto al primer fragmento del apartado
export function UnaTarjeta() {
  return (
    <Tarjeta titulo="React" descripcion="Librería UI" />
  )
}

export { Tarjeta } // Añadido
export default App // Añadido
