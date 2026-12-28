// Capítulo 10 · Hooks personalizados › Ejemplo 1: useLocalStorage
import { useState } from 'react'

function useLocalStorage<T>(
  clave: string,
  valorInicial: T
): [T, (valor: T | ((anterior: T) => T)) => void] {
  const [estado, setEstado] = useState<T>(() => {
    try {
      const guardado = localStorage.getItem(clave)
      return guardado !== null
        ? (JSON.parse(guardado) as T)
        : valorInicial
    } catch {
      return valorInicial
    }
  })

  // Admite un valor o una función, como el setter de useState
  const setValor = (
    nuevoValor: T | ((anterior: T) => T)
  ) => {
    setEstado((anterior) => {
      const valor =
        nuevoValor instanceof Function
          ? nuevoValor(anterior)
          : nuevoValor
      localStorage.setItem(clave, JSON.stringify(valor))
      return valor
    })
  }

  return [estado, setValor]
}

export default useLocalStorage
