import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// Foto grande con el título que va arriba de cada página.
// Recibe el título, la descripción y la imagen por props.
function EncabezadoPagina({ titulo, descripcion, imagen }) {
  return (
    <header className="encabezado">
      <img className="encabezado-imagen" src={imagen} alt="" />
      <div className="encabezado-capa"></div>

      <Container className="encabezado-contenido">
        <p className="encabezado-ruta">
          <Link to="/">Inicio</Link> / {titulo}
        </p>
        <h1 className="encabezado-titulo texto-sello">
          {titulo}
        </h1>
        <p className="encabezado-descripcion">
          {descripcion}
        </p>
      </Container>
    </header>
  );
}

export default EncabezadoPagina;
