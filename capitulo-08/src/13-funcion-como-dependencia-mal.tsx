// Capítulo 8 · Errores frecuentes con useEffect › Funciones como dependencias
import { useEffect, useState } from 'react' // Añadido

interface Perfil {
  nombre: string
}

function MiComponente({ userId }: { userId: number }) {
  const [perfil, setPerfil] = useState<Perfil | null>(null)

  async function cargarPerfil() {
    const r = await fetch(`/api/users/${userId}`)
    setPerfil(await r.json())
  }

  useEffect(() => {
    cargarPerfil()
  }, [cargarPerfil]) // el linter pide incluirla

  return <h1>{perfil?.nombre}</h1>
}

// Añadido: uso del componente. Pide sin parar, porque la función es
// nueva en cada render
export default function Ejemplo() {
  return <MiComponente userId={1} />
}
