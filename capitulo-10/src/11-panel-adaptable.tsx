// Capítulo 10 · Hooks personalizados › Ejemplo 4: useWindowSize
import useWindowSize from './useWindowSize'

function PanelAdaptable() {
  const { ancho } = useWindowSize()
  const esMovil = ancho < 768

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: esMovil
          ? '1fr'
          : 'repeat(3, 1fr)',
        gap: '1rem',
      }}
    >
      <div>Columna 1</div>
      <div>Columna 2</div>
      <div>Columna 3</div>
    </div>
  )
}

export default PanelAdaptable // Añadido
