// Capítulo 5 · JSX: HTML dentro de JavaScript › Estilizar componentes en JSX
// src/Aviso.tsx
import estilos from './Aviso.module.css'

function Aviso() {
  return <p className={estilos.aviso}>Cambios guardados</p>
}

export default Aviso
