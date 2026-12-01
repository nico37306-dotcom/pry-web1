import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { cafeteria } from '../informacion';

function PieDePagina() {
  return (
    <footer id="footer" className="pie">
      <Container>
        <Row className="g-5">
          <Col lg={4}>
            <p className="logo">
              <img src="/logo.svg" alt="" width="42" height="42" />
              <span className="logo-nombre">{cafeteria.nombre}</span>
            </p>
            <p>{cafeteria.descripcion}</p>
            <div className="pie-redes">
              {cafeteria.redes.map((red) => (
                <a key={red.id} href={red.url} target="_blank" rel="noreferrer" aria-label={red.id}>
                  <i className={'bi ' + red.icono}></i>
                </a>
              ))}
            </div>
          </Col>

          <Col xs={6} lg={2}>
            <h2>Secciones</h2>
            <ul>
              <li><Link to="/">Inicio</Link></li>
              <li><Link to="/menu">Menú</Link></li>
              <li><Link to="/nuestro-cafe">Nuestro café</Link></li>
              <li><Link to="/promociones">Promociones</Link></li>
              <li><Link to="/pedidos">Pedidos</Link></li>
              <li><Link to="/nosotros">Nosotros</Link></li>
              <li><Link to="/eventos">Eventos</Link></li>
              <li><Link to="/reservas">Reservas</Link></li>
              <li><Link to="/contacto">Contacto</Link></li>
              <li><Link to="/login">Acceso</Link></li>
            </ul>
          </Col>

          <Col xs={6} lg={3}>
            <h2>Horario</h2>
            <ul>
              {cafeteria.horarios.map((horario) => (
                <li key={horario.dias}>
                  <strong>{horario.dias}</strong>
                  <br />
                  {horario.horas}
                </li>
              ))}
            </ul>
          </Col>

          <Col lg={3}>
            <h2>Visítanos</h2>
            <ul>
              <li>
                <i className="bi bi-geo-alt"></i> {cafeteria.direccion}
              </li>
              <li>
                <i className="bi bi-telephone"></i> {cafeteria.telefono}
              </li>
              <li>
                <i className="bi bi-envelope"></i> {cafeteria.correo}
              </li>
            </ul>
          </Col>
        </Row>

        <p className="pie-final">
          © 2026 {cafeteria.nombre}. Proyecto hecho con React.
        </p>
      </Container>
    </footer>
  );
}

export default PieDePagina;
