// Capítulo 11 · Configuración básica › Definir las rutas
import { Routes, Route } from 'react-router'
import Inicio from './pages/Inicio'
import SobreNosotros from './pages/SobreNosotros'
import Contacto from './pages/Contacto'
import Navegacion from './components/Navegacion'

export default function App() {
  return (
    <>
      <Navegacion />
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route
            path="/sobre-nosotros"
            element={<SobreNosotros />}
          />
          <Route
            path="/contacto"
            element={<Contacto />}
          />
        </Routes>
      </main>
    </>
  )
}
