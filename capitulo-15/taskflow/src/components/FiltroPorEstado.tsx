// src/components/FiltroPorEstado.tsx
import type { EstadoTarea } from "../types";

export type Filtro = EstadoTarea | "todas";

type FiltroPorEstadoProps = {
  valor: Filtro;
  onCambio: (filtro: Filtro) => void;
};

export function FiltroPorEstado({
  valor,
  onCambio,
}: FiltroPorEstadoProps) {
  return (
    <label>
      Mostrar{" "}
      <select
        value={valor}
        onChange={(e) => onCambio(e.target.value as Filtro)}
      >
        <option value="todas">Todas</option>
        <option value="pendiente">Pendientes</option>
        <option value="en_progreso">En progreso</option>
        <option value="completada">Completadas</option>
      </select>
    </label>
  );
}
