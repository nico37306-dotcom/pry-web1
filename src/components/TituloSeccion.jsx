// Título de una sección con un texto opcional debajo
function TituloSeccion({ titulo, texto }) {
  return (
    <div className="titulo-seccion">
      <h2>{titulo}</h2>
      {texto && <p>{texto}</p>}
    </div>
  );
}

export default TituloSeccion;
