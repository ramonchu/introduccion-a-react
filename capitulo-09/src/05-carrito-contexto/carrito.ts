// Capítulo 9 · useReducer: estado complejo
// carrito.ts
export interface Producto {
  id: number
  nombre: string
  precio: number
}

export interface EstadoCarrito {
  productos: Producto[]
  total: number
}

export type AccionCarrito =
  | { type: "AÑADIR"; producto: Producto }
  | { type: "ELIMINAR"; id: number }
  | { type: "LIMPIAR" }

export const estadoInicial: EstadoCarrito = {
  productos: [],
  total: 0,
}

function calcularTotal(productos: Producto[]): number {
  return productos.reduce((suma, p) => suma + p.precio, 0)
}

export function carritoReducer(
  estado: EstadoCarrito,
  accion: AccionCarrito
): EstadoCarrito {
  switch (accion.type) {
    case "AÑADIR": {
      const productos = [...estado.productos, accion.producto]
      return { productos, total: calcularTotal(productos) }
    }
    case "ELIMINAR": {
      // Quita todas las unidades de ese producto
      const productos = estado.productos.filter(
        (p) => p.id !== accion.id
      )
      return { productos, total: calcularTotal(productos) }
    }
    case "LIMPIAR":
      return estadoInicial
    default:
      return estado
  }
}
