// Capítulo 5 · JSX: HTML dentro de JavaScript › Estilizar componentes en JSX
function Boton({ activo }: { activo: boolean }) {
  return (
    <button className={`btn ${activo ? 'btn-activo' : 'btn-inactivo'}`}>
      {activo ? 'Activado' : 'Desactivado'}
    </button>
  )
}

// Añadido: uso del componente
export default function Ejemplo() {
  return (
    <>
      <Boton activo={true} />
      <Boton activo={false} />
    </>
  )
}
