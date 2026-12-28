// Añadido: monta los ejemplos del apartado. Lo que sale por consola,
// en la consola del navegador.
import './config'
import './config-json'
import './modo'
import Cabecera from './components/Cabecera'
import BotonConUrl from './components/BotonConUrl'
import BotonConComponente from './components/BotonConComponente'

export default function App() {
  return (
    <>
      <Cabecera />
      <BotonConUrl />
      <BotonConComponente />
    </>
  )
}
