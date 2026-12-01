import { Container, Row, Col, Accordion } from 'react-bootstrap';
import EncabezadoPagina from '../components/EncabezadoPagina';
import TituloSeccion from '../components/TituloSeccion';

// Datos de la página Nuestro café

// Capas de la cereza del café, de afuera hacia adentro
const partesCereza = [
  { id: 'piel', nombre: 'Piel', color: '#a3192e', texto: 'La capa de afuera. Se pone roja cuando la cereza está madura.' },
  { id: 'pulpa', nombre: 'Pulpa', color: '#e2837c', texto: 'Parte dulce y jugosa. Se quita en el despulpado.' },
  { id: 'mucilago', nombre: 'Mucílago', color: '#f2cf7a', texto: 'Capa pegajosa y azucarada que da dulzor al grano.' },
  { id: 'pergamino', nombre: 'Pergamino', color: '#eadcc2', texto: 'Cascarilla dura que protege la semilla.' },
  { id: 'pelicula', nombre: 'Película plateada', color: '#d6d3cb', texto: 'Piel muy fina que se cae al tostar.' },
  { id: 'grano', nombre: 'Grano', color: '#a9ae7c', texto: 'La semilla. Es lo que tostamos, molemos y servimos.' },
];

const pasos = [
  { id: 'cosecha', icono: 'bi-basket', titulo: 'Cosecha', texto: 'Las cerezas maduras se recogen a mano.' },
  { id: 'despulpado', icono: 'bi-droplet', titulo: 'Despulpado', texto: 'Se quitan la piel y la pulpa.' },
  { id: 'secado', icono: 'bi-sun', titulo: 'Secado', texto: 'El grano se seca al sol entre 15 y 25 días.' },
  { id: 'tostado', icono: 'bi-fire', titulo: 'Tostado', texto: 'Lo tostamos aquí, unos 12 minutos a 210 °C.' },
  { id: 'taza', icono: 'bi-cup-hot', titulo: 'Taza', texto: 'Lo molemos justo antes de preparar tu bebida.' },
];

// acidez y cuerpo van de 1 a 5
const origenes = [
  { id: 'bolivia', pais: 'Bolivia', region: 'Caranavi', altitud: '1.600 m', notas: ['Chocolate', 'Caramelo', 'Naranja'], acidez: 3, cuerpo: 4 },
  { id: 'colombia', pais: 'Colombia', region: 'Huila', altitud: '1.750 m', notas: ['Panela', 'Cacao', 'Frutas'], acidez: 3, cuerpo: 3 },
  { id: 'etiopia', pais: 'Etiopía', region: 'Yirgacheffe', altitud: '2.000 m', notas: ['Arándano', 'Jazmín', 'Limón'], acidez: 5, cuerpo: 2 },
  { id: 'peru', pais: 'Perú', region: 'Cajamarca', altitud: '1.850 m', notas: ['Durazno', 'Miel', 'Nuez'], acidez: 2, cuerpo: 4 },
];

const metodos = [
  { id: 'espresso', nombre: 'Espresso', imagen: '/img/cafe/metodo-espresso.jpg', molienda: 'Muy fina', tiempo: '25 a 30 segundos', pasos: ['Muele 18 g de café.', 'Compacta el café en el portafiltro.', 'Saca 36 g de bebida.'], },
  { id: 'filtrado', nombre: 'Filtrado (V60 o Chemex)', imagen: '/img/cafe/metodo-filtrado.jpg', molienda: 'Media, como sal de mesa', tiempo: '3 minutos', pasos: ['Moja el filtro con agua caliente.', 'Echa un poco de agua y espera 30 segundos.', 'Sirve el resto del agua en círculos.'], },
  { id: 'prensa', nombre: 'Prensa francesa', imagen: '/img/cafe/metodo-prensa.jpg', molienda: 'Gruesa', tiempo: '4 minutos', pasos: ['Pon el café y el agua caliente.', 'Tapa y espera 4 minutos.', 'Baja el émbolo despacio y sirve.'], },
  { id: 'moka', nombre: 'Cafetera italiana (moka)', imagen: '/img/cafe/metodo-moka.jpg', molienda: 'Fina', tiempo: '5 minutos', pasos: ['Llena la base con agua.', 'Pon el café en el filtro sin apretar.', 'Saca del fuego cuando empiece a burbujear.'], },
];

function NuestroCafe() {
  return (
    <div>
      <EncabezadoPagina

        titulo="Nuestro café"
        descripcion="De dónde viene cada grano y cómo prepararlo en casa."
        imagen="/img/encabezados/nuestro-cafe.jpg"
      />

      {/* La cereza del café: un círculo por cada capa, cada uno más pequeño */}
      <section className="seccion">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={5} className="text-center">
              <svg viewBox="0 0 300 300" className="dibujo-cereza">
                {partesCereza.map((parte, numero) => (
                  <circle key={parte.id} cx="150" cy="150" r={140 - numero * 22} fill={parte.color} />
                ))}
              </svg>
            </Col>
            <Col lg={7}>
              <h2>El grano es la semilla de una fruta</h2>
              <p className="texto-destacado">Estas son las capas de la cereza del café, de afuera hacia adentro:</p>
              <ul className="capas">
                {partesCereza.map((parte) => (
                  <li key={parte.id}>
                    <span className="color-capa" style={{ backgroundColor: parte.color }}></span>
                    <div>
                      <strong>{parte.nombre}:</strong> {parte.texto}
                    </div>
                  </li>
                ))}
              </ul>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Proceso */}
      <section className="seccion seccion-verde">
        <Container>
          <TituloSeccion titulo="Del cafeto a tu taza" />
          <Row xs={1} md={3} lg={5} className="g-4">
            {pasos.map((paso, numero) => (
              <Col key={paso.id}>
                <div className="paso">
                  <span className="paso-numero texto-sello">{numero + 1}</span>
                  <i className={'bi ' + paso.icono}></i>
                  <h3>{paso.titulo}</h3>
                  <p>{paso.texto}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Orígenes */}
      <section className="seccion">
        <Container>
          <TituloSeccion
           
            titulo="De dónde viene nuestro café"
            texto="Cada país le da al café un sabor diferente."
          />
          <Row xs={1} md={2} xl={4} className="g-4">
            {origenes.map((origen) => (
              <Col key={origen.id}>
                <div className="origen">
                  <h3>{origen.pais}</h3>
                  <p className="origen-region">
                    {origen.region}, {origen.altitud}
                  </p>
                  <div className="origen-notas">
                    {origen.notas.map((nota) => (
                      <span key={nota} className="etiqueta">
                        {nota}
                      </span>
                    ))}
                  </div>

                  {/* El ancho de la barra es el valor por 20 % (5 = 100 %) */}
                  <p className="origen-subtitulo">Acidez</p>
                  <div className="barra">
                    <div className="barra-relleno" style={{ width: origen.acidez * 20 + '%' }}></div>
                  </div>
                  <p className="origen-subtitulo">Cuerpo</p>
                  <div className="barra">
                    <div className="barra-relleno" style={{ width: origen.cuerpo * 20 + '%' }}></div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Métodos de preparación */}
      <section className="seccion seccion-pergamino">
        <Container>
          <TituloSeccion titulo="Cómo prepararlo en casa" />
          <Accordion defaultActiveKey="espresso">
            {metodos.map((metodo) => (
              <Accordion.Item key={metodo.id} eventKey={metodo.id}>
                <Accordion.Header>{metodo.nombre}</Accordion.Header>
                <Accordion.Body>
                  <Row className="g-4">
                    <Col md={5}>
                      <img className="metodo-imagen" src={metodo.imagen} alt={metodo.nombre} />
                    </Col>
                    <Col md={7}>
                      <p>
                        <strong>Molienda:</strong> {metodo.molienda}
                        <br />
                        <strong>Tiempo:</strong> {metodo.tiempo}
                      </p>
                      <ol>
                        {metodo.pasos.map((paso) => (
                          <li key={paso}>{paso}</li>
                        ))}
                      </ol>
                    </Col>
                  </Row>
                </Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        </Container>
      </section>
    </div>
  );
}

export default NuestroCafe;
