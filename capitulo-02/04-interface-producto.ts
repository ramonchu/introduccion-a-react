// Capítulo 2 · Interfaces
interface Producto {
  nombre: string
  precio: number
}

function mostrarPrecio(p: Producto): void {
  console.log(`${p.nombre}: ${p.precio} €`)
}

mostrarPrecio({ nombre: "Teclado", precio: 45 })
