// src/pages/ProyectosPage.tsx
import { useQuery } from "@tanstack/react-query";
import { TarjetaProyecto } from "../components/TarjetaProyecto";
import { useAuth } from "../hooks/useAuth";
import { obtenerProyectos } from "../services/api";

export default function ProyectosPage() {
  const { usuario, logout } = useAuth();
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["proyectos"],
    queryFn: obtenerProyectos,
  });

  return (
    <main>
      <header>
        <span>Hola, {usuario?.nombre}</span>{" "}
        <button onClick={logout}>Cerrar sesión</button>
      </header>
      <h1>Proyectos</h1>

      {isLoading && <p>Cargando...</p>}
      {isError && (
        <div role="alert">
          <p>No se pudieron cargar los proyectos.</p>
          <button onClick={() => refetch()}>Reintentar</button>
        </div>
      )}
      {data?.map((p) => <TarjetaProyecto key={p.id} proyecto={p} />)}
    </main>
  );
}
