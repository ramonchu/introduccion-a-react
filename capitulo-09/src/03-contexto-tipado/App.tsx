// Capítulo 9 · Contexto con TypeScript
import { TemaProvider, useTema } from './tema-context' // Añadido

function Boton() {
  const { tema, toggleTema } = useTema()
  const fondo = tema === "oscuro" ? "#1a1a1a" : "#ffffff"

  return (
    <button
      style={{ background: fondo }}
      onClick={toggleTema}
    >
      Cambiar tema
    </button>
  )
}

// Añadido: el proveedor que necesita el botón
export default function App() {
  return (
    <TemaProvider>
      <Boton />
    </TemaProvider>
  )
}
