// Capítulo 9 · Migrar a Zustand cuando Context no es suficiente › El carrito reimplementado con Zustand
// carrito-store.ts
import { create } from "zustand"

export interface Producto {
  id: number
  nombre: string
  precio: number
}

interface CarritoStore {
  productos: Producto[]
  total: number
  añadir: (producto: Producto) => void
  eliminar: (id: number) => void
  limpiar: () => void
}

function calcularTotal(productos: Producto[]): number {
  return productos.reduce((suma, p) => suma + p.precio, 0)
}

export const useCarritoStore = create<CarritoStore>()(
  (set) => ({
    productos: [],
    total: 0,

    añadir: (producto) =>
      set((estado) => {
        const productos = [...estado.productos, producto]
        return { productos, total: calcularTotal(productos) }
      }),

    eliminar: (id) =>
      set((estado) => {
        const productos = estado.productos.filter(
          (p) => p.id !== id
        )
        return { productos, total: calcularTotal(productos) }
      }),

    limpiar: () => set({ productos: [], total: 0 }),
  })
)
