// Capítulo 9 · createContext y useContext
// App.tsx
import { TemaProvider, useTema } from "./tema-context"

function App() {
  return (
    <TemaProvider>
      <main>
        <Cabecera />
      </main>
    </TemaProvider>
  )
}

// Ya no recibe ninguna prop de tema
function Cabecera() {
  return (
    <header>
      <Nav />
    </header>
  )
}

// Igual, sin props de tema
function Nav() {
  return <Boton />
}

// Consume el contexto directamente
function Boton() {
  const tema = useTema()
  const fondo = tema === "oscuro" ? "#1a1a1a" : "#ffffff"
  return (
    <button style={{ background: fondo }}>
      Clic
    </button>
  )
}

export default App
