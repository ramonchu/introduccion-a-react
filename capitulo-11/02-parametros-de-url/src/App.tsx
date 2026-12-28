// Capítulo 11 · Parámetros de URL
// Añadido: la App del paso anterior, con las rutas de este apartado
import { Link, Routes, Route } from 'react-router'
import Inicio from './pages/Inicio'
import SobreNosotros from './pages/SobreNosotros'
import Contacto from './pages/Contacto'
import ListaProductos from './pages/ListaProductos'
import DetalleProducto from './pages/DetalleProducto'
import Navegacion from './components/Navegacion'

export default function App() {
  return (
    <>
      <Navegacion />
      <Link to="/productos">Productos</Link>
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route
            path="/productos"
            element={<ListaProductos />}
          />
          <Route
            path="/productos/:id"
            element={<DetalleProducto />}
          />
          {/* Añadido: las rutas del paso anterior */}
          <Route path="/sobre-nosotros" element={<SobreNosotros />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </main>
    </>
  )
} // Añadido
