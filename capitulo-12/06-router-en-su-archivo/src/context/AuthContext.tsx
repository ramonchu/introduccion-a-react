// Capítulo 12 · Rutas protegidas › AuthContext básico
// src/context/AuthContext.tsx
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react';

interface AuthContextType {
  estaAutenticado: boolean;
  iniciarSesion: () => void;
  cerrarSesion: () => void;
}

const AuthContext =
  createContext<AuthContextType | null>(null);

export function AuthProvider(
  { children }: { children: ReactNode }
) {
  const [estaAutenticado, setAutenticado] =
    useState(false);

  function iniciarSesion() {
    setAutenticado(true);
  }

  function cerrarSesion() {
    setAutenticado(false);
  }

  return (
    <AuthContext.Provider
      value={{
        estaAutenticado,
        iniciarSesion,
        cerrarSesion,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error(
      'useAuth debe usarse dentro de AuthProvider'
    );
  }
  return ctx;
}
