// Capítulo 10 · Hooks personalizados › Ejemplo 3: useDebounce
import { useState, useEffect } from 'react'

function useDebounce<T>(valor: T, retraso: number): T {
  const [valorRetrasado, setValorRetrasado] = useState(valor)

  useEffect(() => {
    // Programamos la actualización para dentro de `retraso` ms
    const temporizador = setTimeout(() => {
      setValorRetrasado(valor)
    }, retraso)

    // Si `valor` cambia antes de que pasen `retraso` ms,
    // cancelamos el temporizador anterior y creamos uno nuevo
    return () => clearTimeout(temporizador)
  }, [valor, retraso])

  return valorRetrasado
}

export default useDebounce
