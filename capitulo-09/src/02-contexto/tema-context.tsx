// Capítulo 9 · createContext y useContext
// tema-context.tsx
import { createContext, useContext, useState } from "react"

// 1. Crear el contexto con un valor por defecto
const TemaContext = createContext<"claro" | "oscuro">("claro")

// 2. Proveedor: envuelve el árbol y suministra el valor
export function TemaProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [tema] = useState<"claro" | "oscuro">("claro")

  return (
    <TemaContext.Provider value={tema}>
      {children}
    </TemaContext.Provider>
  )
}

// 3. Hook de consumo
export function useTema() {
  return useContext(TemaContext)
}
