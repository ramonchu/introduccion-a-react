// Capítulo 11 · Redirección y página 404 › Página 404
// Añadido: la App con todas las rutas del capítulo
import { Link, Navigate, Routes, Route } from 'react-router'
import Inicio from './pages/Inicio'
import SobreNosotros from './pages/SobreNosotros'
import Contacto from './pages/Contacto'
import ListaProductos from './pages/ListaProductos'
import DetalleProducto from './pages/DetalleProducto'
import EditarProducto from './pages/EditarProducto'
import Buscar from './pages/Buscar'
import Gracias from './pages/Gracias'
import FormularioAlta from './pages/FormularioAlta'
import Confirmacion from './pages/Confirmacion'
import NotFound from './pages/NotFound'
import EnlaceConEstado from './components/EnlaceConEstado'
import Historial from './components/Historial'
import Navegacion from './components/Navegacion'

export default function App() {
  return (
    <>
      <Navegacion />
      <nav>
        <Link to="/productos">Productos</Link>
        <Link to="/productos/editar">Editar</Link>
        <Link to="/buscar">Buscar</Link>
        <Link to="/alta">Alta</Link>
        <EnlaceConEstado />
      </nav>
      <Historial />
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
          {/* Añadido: el resto de rutas del capítulo */}
          <Route path="/productos" element={<ListaProductos />} />
          <Route path="/productos/editar" element={<EditarProducto />} />
          <Route path="/productos/:id" element={<DetalleProducto />} />
          <Route path="/buscar" element={<Buscar />} />
          <Route path="/gracias" element={<Gracias />} />
          <Route path="/alta" element={<FormularioAlta />} />
          <Route path="/confirmacion" element={<Confirmacion />} />
          {/* Añadido: la redirección, con su comentario

          // Redirige /inicio a /
          Añadido */}
          <Route
            path="/inicio"
            element={<Navigate to="/" replace />}
          />
          {/* Añadido: el comodín cierra la lista */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
} // Añadido
