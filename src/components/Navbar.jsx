import { Container, Navbar as BsNavbar, Nav } from 'react-bootstrap';
import { NavLink, Link } from 'react-router-dom';
import { cafeteria } from '../informacion';

function Navbar() {
  return (
    <>
      {/* Barra verde con horario y teléfono */}
      <div className="barra-info">
        <Container className="barra-info-contenido">
          <span>
            <i className="bi bi-clock"></i> Lun–vie desde las 7:00 · Fin de semana desde las 8:00
          </span>
          <span>
            <i className="bi bi-telephone"></i> {cafeteria.telefono}
          </span>
        </Container>
      </div>

      {/* Barra con el logo y las pestañas */}
      <BsNavbar id="navbar" expand="xxl" sticky="top" collapseOnSelect className="navbar-principal">
        <Container fluid="xxl">
          <BsNavbar.Brand as={Link} to="/" className="logo">
            <img src="/logo.svg" alt="" width="42" height="42" />
            <span>
              <span className="logo-nombre">{cafeteria.nombre}</span>
              <span className="logo-eslogan">Café de origen</span>
            </span>
          </BsNavbar.Brand>

          <BsNavbar.Toggle aria-controls="navbar-pestanas" />

          <BsNavbar.Collapse id="navbar-pestanas">
            <Nav className="ms-auto">
              <Nav.Link as={NavLink} to="/" eventKey="/" end className="navbar-link"><i className="bi bi-house-door"></i> Inicio</Nav.Link>
              <Nav.Link as={NavLink} to="/menu" eventKey="/menu" className="navbar-link"><i className="bi bi-cup-hot"></i> Menú</Nav.Link>
              <Nav.Link as={NavLink} to="/nuestro-cafe" eventKey="/nuestro-cafe" className="navbar-link"><i className="bi bi-globe-americas"></i> Nuestro café</Nav.Link>
              <Nav.Link as={NavLink} to="/promociones" eventKey="/promociones" className="navbar-link"><i className="bi bi-tag"></i> Promociones</Nav.Link>
              <Nav.Link as={NavLink} to="/pedidos" eventKey="/pedidos" className="navbar-link"><i className="bi bi-bag"></i> Pedidos</Nav.Link>
              <Nav.Link as={NavLink} to="/nosotros" eventKey="/nosotros" className="navbar-link"><i className="bi bi-people"></i> Nosotros</Nav.Link>
              <Nav.Link as={NavLink} to="/eventos" eventKey="/eventos" className="navbar-link"><i className="bi bi-calendar-event"></i> Eventos</Nav.Link>
              <Nav.Link as={NavLink} to="/reservas" eventKey="/reservas" className="navbar-link"><i className="bi bi-calendar-check"></i> Reservas</Nav.Link>
              <Nav.Link as={NavLink} to="/contacto" eventKey="/contacto" className="navbar-link"><i className="bi bi-envelope"></i> Contacto</Nav.Link>
              <Nav.Link as={NavLink} to="/login" eventKey="/login" className="navbar-link"><i className="bi bi-person"></i> Acceso</Nav.Link>
            </Nav>
          </BsNavbar.Collapse>
        </Container>
      </BsNavbar>
    </>
  );
}

export default Navbar;
