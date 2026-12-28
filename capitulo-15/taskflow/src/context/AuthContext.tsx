// src/context/AuthContext.tsx
import {
  createContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import type { Usuario } from "../types";

interface AuthContextValue {
  usuario: Usuario | null;
  cargando: boolean;
  login: (email: string, contrasena: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext =
  createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [cargando, setCargando] = useState(true);

  // Al montar, recuperar sesión guardada
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      // En una app real harías una petición para
      // verificar el token. Aquí lo simulamos.
      setUsuario({
        id: "u1",
        nombre: "Ada Lovelace",
        email: "ada@taskflow.dev",
      });
    }
    setCargando(false);
  }, []);

  async function login(email: string, contrasena: string) {
    // Simula latencia de red
    await new Promise((r) => setTimeout(r, 800));

    if (email === "ada@taskflow.dev" && contrasena === "1234") {
      const user: Usuario = {
        id: "u1",
        nombre: "Ada Lovelace",
        email,
      };
      localStorage.setItem("token", "fake-jwt-token");
      setUsuario(user);
    } else {
      throw new Error("Credenciales incorrectas");
    }
  }

  function logout() {
    localStorage.removeItem("token");
    setUsuario(null);
  }

  return (
    <AuthContext.Provider
      value={{ usuario, cargando, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
