// Capítulo 9 · El problema: prop drilling
// App.tsx
import { useState } from "react"

function App() {
  const [tema] = useState<"claro" | "oscuro">("claro")

  return (
    <main>
      <Cabecera tema={tema} />
    </main>
  )
}

// Cabecera no usa el tema, pero lo pasa hacia abajo
function Cabecera({ tema }: { tema: "claro" | "oscuro" }) {
  return (
    <header>
      <Nav tema={tema} />
    </header>
  )
}

// Nav tampoco lo usa, solo lo transmite
function Nav({ tema }: { tema: "claro" | "oscuro" }) {
  return <Boton tema={tema} />
}

// Aquí es donde se necesita de verdad
function Boton({ tema }: { tema: "claro" | "oscuro" }) {
  const fondo = tema === "oscuro" ? "#1a1a1a" : "#ffffff"
  return (
    <button style={{ background: fondo }}>
      Clic
    </button>
  )
}

export default App
