// Capítulo 8 · Errores frecuentes con useEffect › Funciones como dependencias
import { useEffect, useState } from 'react' // Añadido

// Añadido: el componente del ejemplo anterior
interface Perfil {
  nombre: string
}

function MiComponente({ userId }: { userId: number }) {
  const [perfil, setPerfil] = useState<Perfil | null>(null)
// Añadido: aquí empieza la opción A
  useEffect(() => {
    async function cargarPerfil() {
      const r = await fetch(`/api/users/${userId}`)
      setPerfil(await r.json())
    }

    cargarPerfil()
  }, [userId]) // solo necesitas las dependencias reales
// Añadido: aquí sigue el componente
  return <h1>{perfil?.nombre}</h1>
}

// Añadido: uso del componente
export default function Ejemplo() {
  return <MiComponente userId={1} />
}
