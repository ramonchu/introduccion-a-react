// src/pages/LoginPage.tsx
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Navigate, useNavigate } from "react-router";
import { z } from "zod";
import { useAuth } from "../hooks/useAuth";

const esquema = z.object({
  email: z.email("Introduce un email válido"),
  contrasena: z.string().min(4, "Mínimo 4 caracteres"),
});

type Credenciales = z.infer<typeof esquema>;

export function LoginPage() {
  const { usuario, login } = useAuth();
  const navigate = useNavigate();
  const [errorLogin, setErrorLogin] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Credenciales>({ resolver: zodResolver(esquema) });

  async function entrar(datos: Credenciales) {
    setErrorLogin("");
    try {
      await login(datos.email, datos.contrasena);
      navigate("/proyectos", { replace: true });
    } catch {
      setErrorLogin("Credenciales incorrectas");
    }
  }

  // Si ya hay sesión, no tiene sentido pedir los datos
  if (usuario) {
    return <Navigate to="/proyectos" replace />;
  }

  return (
    <main>
      <h1>TaskFlow</h1>
      <form onSubmit={handleSubmit(entrar)} noValidate>
        <label>
          Email
          <input type="email" {...register("email")} />
        </label>
        {errors.email && <p role="alert">{errors.email.message}</p>}

        <label>
          Contraseña
          <input type="password" {...register("contrasena")} />
        </label>
        {errors.contrasena && (
          <p role="alert">{errors.contrasena.message}</p>
        )}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Entrando..." : "Entrar"}
        </button>
        {errorLogin && <p role="alert">{errorLogin}</p>}
      </form>
    </main>
  );
}
