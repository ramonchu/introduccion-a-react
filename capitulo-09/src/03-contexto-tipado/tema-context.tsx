// Capítulo 9 · Contexto con TypeScript
// tema-context.tsx
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react"

interface TemaContextoTipo {
  tema: "claro" | "oscuro"
  toggleTema: () => void
}

// Valor inicial undefined — obliga a usar el Provider
const TemaContext = createContext<
  TemaContextoTipo | undefined
>(undefined)

export function TemaProvider({
  children,
}: {
  children: ReactNode
}) {
  const [tema, setTema] = useState<"claro" | "oscuro">(
    "claro"
  )

  function toggleTema() {
    setTema((t) => (t === "claro" ? "oscuro" : "claro"))
  }

  return (
    <TemaContext.Provider value={{ tema, toggleTema }}>
      {children}
    </TemaContext.Provider>
  )
}

// Hook con guardia: lanza error si se usa fuera del Provider
export function useTema(): TemaContextoTipo {
  const ctx = useContext(TemaContext)
  if (ctx === undefined) {
    throw new Error(
      "useTema debe usarse dentro de TemaProvider"
    )
  }
  return ctx
}
