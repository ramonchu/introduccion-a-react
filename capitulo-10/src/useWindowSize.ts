// Capítulo 10 · Hooks personalizados › Ejemplo 4: useWindowSize
import { useState, useEffect } from 'react'

interface TamanioVentana {
  ancho: number
  alto: number
}

function useWindowSize(): TamanioVentana {
  const [tamanio, setTamanio] = useState<TamanioVentana>(() => ({
    ancho: window.innerWidth,
    alto: window.innerHeight,
  }))

  useEffect(() => {
    function actualizarTamanio() {
      setTamanio({
        ancho: window.innerWidth,
        alto: window.innerHeight,
      })
    }

    // Escuchamos el evento resize
    window.addEventListener('resize', actualizarTamanio)

    // La limpieza es obligatoria: si el componente se
    // desmonta, eliminamos el listener para evitar fugas
    return () => {
      window.removeEventListener('resize', actualizarTamanio)
    }
  }, [])
  // Array vacío: el listener se registra una vez
  // y se elimina cuando el componente se desmonte

  return tamanio
}

export default useWindowSize
