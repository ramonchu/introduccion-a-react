// Capítulo 6 · Manejo de eventos › Eventos sintéticos de React
function handleClick(evento: React.MouseEvent<HTMLButtonElement>) {
  const eventoNativo = evento.nativeEvent
  console.log(eventoNativo.timeStamp)
}

// Añadido: botón que usa el manejador
export default function Ejemplo() {
  return <button onClick={handleClick}>Ver el evento nativo</button>
}
