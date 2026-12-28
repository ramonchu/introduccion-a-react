// Capítulo 4 · Importar recursos estáticos › Imágenes
// src/components/Cabecera.tsx
import logoUrl from '../assets/logo.png'

function Cabecera() {
  return (
    <header>
      <img src={logoUrl} alt="Logo de la aplicación" />
    </header>
  )
}

export default Cabecera
