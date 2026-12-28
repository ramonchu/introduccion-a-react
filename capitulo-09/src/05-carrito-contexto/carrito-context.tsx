// Capítulo 9 · Contexto + useReducer
// carrito-context.tsx
import {
  createContext,
  useContext,
  useReducer,
  type ReactNode,
} from "react"
import {
  carritoReducer,
  estadoInicial,
  type EstadoCarrito,
  type AccionCarrito,
} from "./carrito"

interface CarritoContextoTipo {
  estado: EstadoCarrito
  dispatch: React.Dispatch<AccionCarrito>
}

const CarritoContext = createContext<
  CarritoContextoTipo | undefined
>(undefined)

export function CarritoProvider({
  children,
}: {
  children: ReactNode
}) {
  const [estado, dispatch] = useReducer(
    carritoReducer,
    estadoInicial
  )

  return (
    <CarritoContext.Provider value={{ estado, dispatch }}>
      {children}
    </CarritoContext.Provider>
  )
}

export function useCarrito(): CarritoContextoTipo {
  const ctx = useContext(CarritoContext)
  if (ctx === undefined) {
    throw new Error(
      "useCarrito debe usarse dentro de CarritoProvider"
    )
  }
  return ctx
}
