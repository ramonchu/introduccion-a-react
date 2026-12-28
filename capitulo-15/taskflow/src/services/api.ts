// src/services/api.ts
import axios from "axios";
import type { DatosTarea, Proyecto, Tarea } from "../types";

const cliente = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "/api",
});

// Añade el token a todas las peticiones
cliente.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// --- Proyectos ---

export function obtenerProyectos(): Promise<Proyecto[]> {
  return cliente.get("/proyectos").then((r) => r.data);
}

// --- Tareas ---

export function obtenerTareas(
  proyectoId: string
): Promise<Tarea[]> {
  return cliente
    .get(`/proyectos/${proyectoId}/tareas`)
    .then((r) => r.data);
}

export function crearTarea(
  proyectoId: string,
  datos: DatosTarea
): Promise<Tarea> {
  return cliente
    .post(`/proyectos/${proyectoId}/tareas`, datos)
    .then((r) => r.data);
}

export function actualizarTarea(
  id: string,
  datos: Partial<DatosTarea>
): Promise<Tarea> {
  return cliente
    .patch(`/tareas/${id}`, datos)
    .then((r) => r.data);
}

export function eliminarTarea(id: string): Promise<void> {
  return cliente.delete(`/tareas/${id}`).then(() => undefined);
}
