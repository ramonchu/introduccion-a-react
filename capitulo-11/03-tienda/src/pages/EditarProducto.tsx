// Capítulo 11 · Pasar estado entre rutas con location.state › Lo que debes saber sobre el state
import { useNavigate } from 'react-router' // Añadido

// Añadido: el formulario de edición del que habla el fragmento
export default function EditarProducto() {
  const navigate = useNavigate()

  function guardar() {
    // Ejemplo: formulario que muestra un mensaje de éxito
    // en la misma página de listado tras guardar

    // En el formulario de edición:
    navigate('/productos', {
      state: { mensaje: 'Producto actualizado correctamente' },
    })
  } // Añadido

  return <button onClick={guardar}>Guardar cambios</button>
}
