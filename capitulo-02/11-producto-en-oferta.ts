// Capítulo 2 · Tipos intersección
interface Producto {
  nombre: string
  precio: number
}

type ConDescuento = {
  descuento: number
}

type ProductoEnOferta = Producto & ConDescuento

const oferta: ProductoEnOferta = {
  nombre: "Monitor",
  precio: 299,
  descuento: 15,
}

console.log(`${oferta.nombre}: ${oferta.descuento}%`)
