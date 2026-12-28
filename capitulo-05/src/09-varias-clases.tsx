// Capítulo 5 · JSX: HTML dentro de JavaScript › Estilizar componentes en JSX
function Boton({ activo, grande }: { activo: boolean; grande: boolean }) {
  const clases = [
    'btn',
    activo ? 'btn-activo' : 'btn-inactivo',
    grande ? 'btn-grande' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return <button className={clases}>Enviar</button>
}

// Añadido: uso del componente
export default function Ejemplo() {
  return (
    <>
      <Boton activo={true} grande={true} />
      <Boton activo={false} grande={false} />
    </>
  )
}
