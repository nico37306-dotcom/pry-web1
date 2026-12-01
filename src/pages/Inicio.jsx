import { Container, Row, Col, Carousel } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import TituloSeccion from '../components/TituloSeccion';
import TarjetaProducto from '../components/TarjetaProducto';
import { productos } from '../catalogo';
import { cafeteria } from '../informacion';

// Datos de la página de Inicio

const diapositivas = [
  { id: 'origen', imagen: '/img/inicio/hero-1.jpg', alt: 'Barista sirviendo leche sobre un capuchino', titulo: 'Café de origen, tostado en casa', texto: 'Compramos el grano directo a pequeñas fincas y lo preparamos al momento.', boton1: { texto: 'Ver el menú', ruta: '/menu' }, boton2: { texto: 'Reservar una mesa', ruta: '/reservas' }, },
  { id: 'cafeto', imagen: '/img/inicio/hero-2.jpg', alt: 'Costal de yute lleno de granos de café', titulo: 'Del cafeto a tu taza', texto: 'Conoce de dónde viene cada grano y cómo lo preparamos.', boton1: { texto: 'Conocer nuestro café', ruta: '/nuestro-cafe' }, boton2: { texto: 'Ver eventos', ruta: '/eventos' }, },
  { id: 'lugar', imagen: '/img/inicio/hero-3.jpg', alt: 'Salón de la cafetería con mesas y plantas', titulo: 'Pide y recoge sin hacer fila', texto: 'Haz tu pedido desde la página y pasa a recogerlo a la hora que elijas.', boton1: { texto: 'Hacer un pedido', ruta: '/pedidos' }, boton2: { texto: 'Cómo llegar', ruta: '/contacto' }, },
];

const razones = [
  { id: 'origen', icono: 'bi-geo-alt', titulo: 'Grano de origen', texto: 'Compramos directo a 12 fincas.' },
  { id: 'tostado', icono: 'bi-fire', titulo: 'Tostado aquí mismo', texto: 'Tostamos cada semana, en tandas pequeñas.' },
  { id: 'momento', icono: 'bi-stopwatch', titulo: 'Preparado al momento', texto: 'Molemos el grano cuando pides tu bebida.' },
];

const testimonios = [
  { id: 'camila', nombre: 'Camila Ortega', detalle: 'Viene todas las mañanas', foto: '/img/testimonios/camila.jpg', estrellas: 5, texto: 'Pedí un cortado por recomendación del barista y ahora es lo único que tomo.', },
  { id: 'mateo', nombre: 'Mateo Salinas', detalle: 'Estudia en la terraza', foto: '/img/testimonios/mateo.jpg', estrellas: 5, texto: 'Buen wifi, buena música y el desayuno de los sábados vale la pena.', },
  { id: 'sofia', nombre: 'Sofía Herrera', detalle: 'Fue a la cata de cafés', foto: '/img/testimonios/sofia.jpg', estrellas: 5, texto: 'Fui a la cata sin saber nada y aprendí por qué un café sabe a frutas y otro a chocolate.', },
  { id: 'diego', nombre: 'Diego Paredes', detalle: 'Fan del cheesecake', foto: '/img/testimonios/diego.jpg', estrellas: 4, texto: 'El cheesecake de arándanos es de los mejores que he probado.', },
];

function Inicio() {
  // Solo los productos marcados como destacados
  const favoritos = productos.filter((producto) => producto.destacado);

  return (
    <div>
      {/* Carrusel */}
      <section>
        <Carousel fade interval={6000}>
          {diapositivas.map((diapositiva) => (
            <Carousel.Item key={diapositiva.id}>
              <div className="diapositiva">
                <img className="diapositiva-imagen" src={diapositiva.imagen} alt={diapositiva.alt} />
                <div className="diapositiva-capa"></div>
                <Container className="diapositiva-texto">
                  <h2 className="texto-sello">{diapositiva.titulo}</h2>
                  <p>{diapositiva.texto}</p>
                  <div className="botones">
                    <Link to={diapositiva.boton1.ruta} className="btn boton boton-cereza">
                      {diapositiva.boton1.texto}
                    </Link>
                    <Link to={diapositiva.boton2.ruta} className="btn boton boton-claro">
                      {diapositiva.boton2.texto}
                    </Link>
                  </div>
                </Container>
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </section>

      {/* Información rápida */}
      <section className="inicio-info">
        <Container>
          <Row className="g-4">
            <Col md={4}>
              <i className="bi bi-clock"></i> <strong>Horario:</strong> lunes a viernes desde las 7:00; fines de semana desde las 8:00
            </Col>
            <Col md={4}>
              <i className="bi bi-geo-alt"></i> <strong>Dirección:</strong> {cafeteria.direccion}
            </Col>
            <Col md={4}>
              <i className="bi bi-telephone"></i> <strong>Teléfono:</strong> {cafeteria.telefono}
            </Col>
          </Row>
        </Container>
      </section>

      {/* Bienvenida */}
      <section className="seccion">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={5}>
              <div className="inicio-foto">
                <img className="foto-redondeada" src="/img/inicio/manos-taza.jpg" alt="Manos sosteniendo una taza de café" />
                <div className="sello">
                  <span>Tostado en casa desde</span>
                  <strong className="texto-sello">2016</strong>
                </div>
              </div>
            </Col>
            <Col lg={7}>
              <h1>El café es la semilla de una cereza</h1>
              <p className="texto-destacado">
                Por eso nos llamamos así. Detrás de cada taza hay una fruta roja que alguien cosechó a mano.
              </p>
              <ul className="razones">
                {razones.map((razon) => (
                  <li key={razon.id}>
                    <i className={'bi ' + razon.icono}></i>
                    <div>
                      <h3>{razon.titulo}</h3>
                      <p>{razon.texto}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link to="/nuestro-cafe" className="btn boton boton-verde">
                Conoce nuestro café
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Productos favoritos */}
      <section className="seccion seccion-pergamino">
        <Container>
          <TituloSeccion titulo="Los favoritos de la casa" texto="Lo que más piden nuestros clientes." />
          <Row xs={1} sm={2} lg={4} className="g-4">
            {favoritos.map((producto) => (
              <Col key={producto.id}>
                <TarjetaProducto producto={producto} />
              </Col>
            ))}
          </Row>
          <p className="ver-mas">
            <Link to="/menu" className="enlace-fuerte">
              Ver el menú completo
            </Link>
          </p>
        </Container>
      </section>

      {/* Promoción */}
      <section className="inicio-promo">
        <img className="inicio-promo-imagen" src="/img/inicio/brunch.jpg" alt="" />
        <Container className="inicio-promo-contenido">
          <div className="inicio-promo-tarjeta">
            <span className="etiqueta etiqueta-nuevo">Lunes a viernes, de 7:00 a 11:00</span>
            <h2>Combo desayuno por Bs 40</h2>
            <p>Americano o capuchino con tostada de palta o panqueques.</p>
            <Link to="/promociones" className="btn boton boton-cereza">
              Ver promociones
            </Link>
          </div>
        </Container>
      </section>

      {/* Opiniones de clientes */}
      <section className="seccion">
        <Container>
          <TituloSeccion titulo="Lo que dicen de nosotros" />
          <Row xs={1} md={2} xl={4} className="g-4">
            {testimonios.map((testimonio) => (
              <Col key={testimonio.id}>
                <div className="testimonio">
                  <p className="estrellas">{'★'.repeat(testimonio.estrellas)}</p>
                  <p className="testimonio-texto">"{testimonio.texto}"</p>
                  <div className="testimonio-autor">
                    <img src={testimonio.foto} alt={testimonio.nombre} />
                    <div>
                      <strong>{testimonio.nombre}</strong>
                      <span>{testimonio.detalle}</span>
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </div>
  );
}

export default Inicio;
