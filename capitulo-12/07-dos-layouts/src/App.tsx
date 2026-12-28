// Capítulo 12 · Estructura de rutas en un archivo separado › App.tsx simplificado
// src/App.tsx
import { BrowserRouter } from
  'react-router';
import { AuthProvider } from
  './context/AuthContext';
import { AppRouter } from './router';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </AuthProvider>
  );
}
