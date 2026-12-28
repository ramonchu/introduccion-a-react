// Capítulo 7 · Cuándo separar el estado › Estado compartido: lifting state up
import { useState } from 'react' // Añadido

type TemperaturaProps = {
  valor: number
  onChange: (v: number) => void
  etiqueta: string
}

function InputTemperatura({
  valor,
  onChange,
  etiqueta,
}: TemperaturaProps) {
  // Lo que se está tecleando; null cuando nadie escribe aquí
  const [texto, setTexto] = useState<string | null>(null)

  function handleChange(nuevo: string) {
    setTexto(nuevo)
    // Vacío o a medias (un signo menos suelto): aún no hay número
    if (nuevo !== '') onChange(Number(nuevo))
  }

  return (
    <label>
      {etiqueta}
      <input
        type="number"
        value={texto ?? valor}
        onChange={e => handleChange(e.target.value)}
        onBlur={() => setTexto(null)}
      />
    </label>
  )
}

function ConversorTemperatura() {
  const [celsius, setCelsius] = useState(0)

  // Redondeo a dos decimales para no mostrar 31.999999999999996
  const fahrenheit = Math.round((celsius * 1.8 + 32) * 100) / 100

  function handleCelsius(v: number) {
    setCelsius(v)
  }

  function handleFahrenheit(v: number) {
    setCelsius((v - 32) / 1.8)
  }

  return (
    <div>
      <InputTemperatura
        valor={Math.round(celsius * 100) / 100}
        onChange={handleCelsius}
        etiqueta="Celsius"
      />
      <InputTemperatura
        valor={fahrenheit}
        onChange={handleFahrenheit}
        etiqueta="Fahrenheit"
      />
    </div>
  )
}

export default ConversorTemperatura // Añadido
