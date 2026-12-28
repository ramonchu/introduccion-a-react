// Capítulo 9 · Tipado avanzado del reducer: acciones con discriminated unions › Añadir una acción nueva al tipo
export interface Producto {
  id: number
  nombre: string
  precio: number
  cantidad?: number // opcional: 1 por defecto si no se especifica
}

function calcularTotal(productos: Producto[]): number {
  return productos.reduce(
    (suma, p) => suma + p.precio * (p.cantidad ?? 1),
    0
  )
}

export function contarUnidades(productos: Producto[]): number {
  return productos.reduce((n, p) => n + (p.cantidad ?? 1), 0)
}

// Añadido: sin cambios desde la versión anterior
export interface EstadoCarrito {
  productos: Producto[]
  total: number
}

// Añadido: el tipo con la acción nueva
export type AccionCarrito =
  | { type: "AÑADIR"; producto: Producto }
  | { type: "ELIMINAR"; id: number }
  | { type: "ACTUALIZAR_CANTIDAD"; id: number; cantidad: number }
  | { type: "LIMPIAR" }

// Añadido: sin cambios desde la versión anterior
export const estadoInicial: EstadoCarrito = {
  productos: [],
  total: 0,
}

// Añadido: el reducer con todas las acciones
export function carritoReducer(
  estado: EstadoCarrito,
  accion: AccionCarrito
): EstadoCarrito {
  switch (accion.type) {
    case "AÑADIR": {
      // Si ya está en el carrito, suma una unidad
      const yaEsta = estado.productos.some(
        (p) => p.id === accion.producto.id
      )
      const productos = yaEsta
        ? estado.productos.map((p) =>
            p.id === accion.producto.id
              ? { ...p, cantidad: (p.cantidad ?? 1) + 1 }
              : p
          )
        : [...estado.productos, accion.producto]
      return { productos, total: calcularTotal(productos) }
    }

    case "ELIMINAR": {
      const productos = estado.productos.filter(
        (p) => p.id !== accion.id
      )
      return { productos, total: calcularTotal(productos) }
    }

    case "ACTUALIZAR_CANTIDAD": {
      const productos = estado.productos.map((p) =>
        p.id === accion.id
          ? { ...p, cantidad: accion.cantidad }
          : p
      )
      return { productos, total: calcularTotal(productos) }
    }

    case "LIMPIAR":
      return estadoInicial

    default: {
      // Si falta un case, TypeScript marca error en esta línea
      const _exhaustivo: never = accion
      return _exhaustivo
    }
  }
}
