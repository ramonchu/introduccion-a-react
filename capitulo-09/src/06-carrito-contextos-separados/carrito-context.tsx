// Capítulo 9 · Dividir el contexto para mejorar el rendimiento › Dos contextos separados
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

// Contexto para el estado — cambia con cada acción
const CarritoEstadoContext = createContext<
  EstadoCarrito | undefined
>(undefined)

// Contexto para el dispatch — nunca cambia
const CarritoDispatchContext = createContext<
  React.Dispatch<AccionCarrito> | undefined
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
    <CarritoEstadoContext.Provider value={estado}>
      <CarritoDispatchContext.Provider value={dispatch}>
        {children}
      </CarritoDispatchContext.Provider>
    </CarritoEstadoContext.Provider>
  )
}

// Añadido: aquí empiezan los dos hooks del apartado siguiente
export function useCarritoEstado(): EstadoCarrito {
  const ctx = useContext(CarritoEstadoContext)
  if (ctx === undefined) {
    throw new Error(
      "useCarritoEstado debe usarse dentro de CarritoProvider"
    )
  }
  return ctx
}

export function useCarritoDispatch(): React.Dispatch<AccionCarrito> {
  const ctx = useContext(CarritoDispatchContext)
  if (ctx === undefined) {
    throw new Error(
      "useCarritoDispatch debe usarse dentro de CarritoProvider"
    )
  }
  return ctx
}
