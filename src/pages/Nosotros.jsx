import { Container, Row, Col } from 'react-bootstrap';
import EncabezadoPagina from '../components/EncabezadoPagina';
import TituloSeccion from '../components/TituloSeccion';

// Datos de la página Nosotros

const historia = [
  'La Cereza abrió en 2016 con cuatro mesas, una cafetera de segunda mano y una idea: servir café que supiera a su origen.',
  'Le pusimos ese nombre porque el café es la semilla de una fruta roja, y su sabor depende de quién la cultiva y cómo la cuida.',
  'Hoy compramos directo a 12 fincas, tostamos cada semana en el local y seguimos preparando cada taza al momento.',
];

const datos = [
  { id: 'apertura', valor: '2016', texto: 'año en que abrimos' },
  { id: 'fincas', valor: '12', texto: 'fincas con las que trabajamos' },
  { id: 'origenes', valor: '4', texto: 'tipos de café en la barra' },
];

const lineaTiempo = [
  { anio: 2016, titulo: 'Abrimos', texto: 'Cuatro mesas y un menú de seis bebidas.' },
  { anio: 2018, titulo: 'Nuestra tostadora', texto: 'Empezamos a tostar el café en el local.' },
  { anio: 2020, titulo: 'Café a domicilio', texto: 'Llevamos café en grano y bebidas a las casas.' },
  { anio: 2022, titulo: 'Compra directa', texto: 'Trabajamos directo con 12 fincas.' },
  { anio: 2024, titulo: 'Terraza y talleres', texto: 'Abrimos la terraza y los primeros talleres.' },
  { anio: 2026, titulo: 'Diez años', texto: 'Celebramos con un café especial de aniversario.' },
];

const valores = [
  { id: 'compra-directa', icono: 'bi-people', titulo: 'Compra directa', texto: 'Compramos sin intermediarios.' },
  { id: 'al-momento', icono: 'bi-stopwatch', titulo: 'Hecho al momento', texto: 'Cada bebida se prepara cuando la pides.' },
  { id: 'cero-desperdicio', icono: 'bi-recycle', titulo: 'Cero desperdicio', texto: 'El café usado se vuelve abono para huertos.' },
  { id: 'comunidad', icono: 'bi-door-open', titulo: 'Comunidad', texto: 'Catas, talleres y música abiertos a todos.' },
];

function Nosotros() {
  return (
    <div>
      <EncabezadoPagina

        titulo="Nosotros"
        descripcion="Una cafetería que empezó con cuatro mesas y una idea."
        imagen="/img/encabezados/nosotros.jpg"
      />

      {/* Historia */}
      <section className="seccion">
        <Container>
          <Row className="g-5 align-items-center">
            <Col lg={6}>
              <h2>Nuestra historia</h2>
              {historia.map((parrafo, numero) => (
                <p key={numero}>{parrafo}</p>
              ))}
              <div className="datos">
                {datos.map((dato) => (
                  <div key={dato.id}>
                    <strong className="texto-sello">{dato.valor}</strong>
                    <span>{dato.texto}</span>
                  </div>
                ))}
              </div>
            </Col>
            <Col lg={6}>
              <img className="foto-redondeada foto-historia" src="/img/nosotros/historia.jpg" alt="Barra de la cafetería" />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Línea de tiempo */}
      <section className="seccion seccion-pergamino">
        <Container>
          <TituloSeccion titulo="Nuestros años" />
          <ul className="linea-tiempo">
            {lineaTiempo.map((momento) => (
              <li key={momento.anio}>
                <span className="anio texto-sello">{momento.anio}</span>
                <div>
                  <h3>{momento.titulo}</h3>
                  <p>{momento.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Valores */}
      <section className="seccion">
        <Container>
          <TituloSeccion titulo="Lo que nos importa" />
          <Row xs={1} sm={2} lg={4} className="g-4">
            {valores.map((valor) => (
              <Col key={valor.id}>
                <div className="valor">
                  <i className={'bi ' + valor.icono}></i>
                  <h3>{valor.titulo}</h3>
                  <p>{valor.texto}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </div>
  );
}

export default Nosotros;
