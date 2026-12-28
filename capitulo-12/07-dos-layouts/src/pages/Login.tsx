// Capítulo 12 · Rutas protegidas › AuthContext básico
// src/pages/Login.tsx
import { useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  function entrar() {
    iniciarSesion();
    // Añadido: el destino nuevo que indica el apartado «El árbol de rutas completo»
    navigate('/app/dashboard', { replace: true });
  }

  return <button onClick={entrar}>Entrar</button>;
}
