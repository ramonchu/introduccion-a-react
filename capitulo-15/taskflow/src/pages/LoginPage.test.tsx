// src/pages/LoginPage.test.tsx
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { afterEach, expect, test } from "vitest";
import { AuthProvider } from "../context/AuthContext";
import { LoginPage } from "./LoginPage";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

async function entrarCon(contrasena: string) {
  render(
    <MemoryRouter initialEntries={["/login"]}>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/proyectos" element={<h1>Proyectos</h1>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );
  await userEvent.type(
    screen.getByLabelText("Email"),
    "ada@taskflow.dev"
  );
  await userEvent.type(
    screen.getByLabelText("Contraseña"),
    contrasena
  );
  await userEvent.click(
    screen.getByRole("button", { name: "Entrar" })
  );
}

// login tarda 800 ms: esperamos hasta 2 segundos
const espera = { timeout: 2000 };

test("muestra un error si la contraseña no es correcta", async () => {
  await entrarCon("9999");
  const aviso = await screen.findByRole("alert", {}, espera);
  expect(aviso.textContent).toBe("Credenciales incorrectas");
  expect(localStorage.getItem("token")).toBeNull();
});

test("entra en proyectos con la contraseña correcta", async () => {
  await entrarCon("1234");
  await screen.findByRole("heading", { name: "Proyectos" }, espera);
  expect(localStorage.getItem("token")).not.toBeNull();
});
