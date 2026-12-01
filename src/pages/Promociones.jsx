import { Container, Row, Col, Table } from 'react-bootstrap';
import { useState } from 'react';
import EncabezadoPagina from '../components/EncabezadoPagina';
import TituloSeccion from '../components/TituloSeccion';


// Casillas de la tarjeta de sellos
const casillas = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Datos de la página Promociones

// "numero" es lo que devuelve new Date().getDay(): domingo = 0, lunes = 1 ... sábado = 6
const promoPorDia = [
  { numero: 1, dia: 'Lunes', titulo: 'Lunes de americano', detalle: 'Tu segundo americano a mitad de precio.' },
  { numero: 2, dia: 'Martes', titulo: 'Martes de estudiantes', detalle: '20 % de descuento con tu carnet universitario.' },
  { numero: 3, dia: 'Miércoles', titulo: 'Café + postre', detalle: 'Cualquier postre a Bs 10 si lo pides con un café.' },
  { numero: 4, dia: 'Jueves', titulo: '2x1 en lattes', detalle: 'De 16:00 a 19:00.' },
  { numero: 5, dia: 'Viernes', titulo: 'Viernes frío', detalle: 'Frappés y bebidas frías con 25 % de descuento.' },
  { numero: 6, dia: 'Sábado', titulo: 'Sábado de panadería', detalle: 'Llévate 4 piezas de pan y paga 3.' },
  { numero: 0, dia: 'Domingo', titulo: 'Desayuno en familia', detalle: '15 % de descuento en mesas de 4 o más.' },
];

const promociones = [
  { id: 'combo-desayuno', titulo: 'Combo desayuno', insignia: 'Bs 40', imagen: '/img/promociones/combo-desayuno.jpg', descripcion: 'Americano o capuchino con tostada de palta o panqueques.', vigencia: 'Lunes a viernes, de 7:00 a 11:00', codigo: null, },
  { id: 'dos-por-uno', titulo: '2x1 en lattes', insignia: '2x1', imagen: '/img/promociones/dos-por-uno.jpg', descripcion: 'Pide un latte y el segundo va por nuestra cuenta.', vigencia: 'Jueves, de 16:00 a 19:00', codigo: 'LATTE2X1', },
  { id: 'viernes-frio', titulo: 'Viernes frío', insignia: '-25 %', imagen: '/img/promociones/tarde-fria.jpg', descripcion: 'Frappés, cold brew e iced lattes con descuento.', vigencia: 'Viernes, todo el día', codigo: 'FRIO25', },
  { id: 'cafe-y-postre', titulo: 'Café + postre', insignia: 'Bs 10', imagen: '/img/promociones/cafe-y-postre.jpg', descripcion: 'Agrega cualquier postre por Bs 10 al pedir un café.', vigencia: 'Miércoles, todo el día', codigo: null, },
  { id: 'estudiantes', titulo: 'Descuento de estudiante', insignia: '-20 %', imagen: '/img/promociones/estudiantes.jpg', descripcion: 'Muestra tu carnet universitario vigente.', vigencia: 'Martes, todo el día', codigo: 'ESTUDIO20', },
  { id: 'cumpleanos', titulo: 'Postre de cumpleaños', insignia: 'Gratis', imagen: '/img/promociones/cumpleanos.jpg', descripcion: 'Una porción de torta gratis el día de tu cumpleaños.', vigencia: 'Todo el año, mostrando tu carnet', codigo: null, },
];

function Promociones() {
  // getDay devuelve un número del 0 al 6; buscamos la promoción de hoy.
  const hoy = new Date().getDay();
  const promoDeHoy = promoPorDia.find(promo => promo.numero === hoy);
  const [sellos, setSellos] = useState(3);

  return (
    <div>
      <EncabezadoPagina

        titulo="Promociones"
        descripcion="Cada día de la semana tiene su promo."
        imagen="/img/encabezados/promociones.jpg"
      />

      {/* Promo de hoy y tabla de la semana */}
      <section className="seccion">
        <Container>
          <Row className="g-5 align-items-center">
            <Col lg={5}>
              <div className="promo-hoy">
                <span className="etiqueta etiqueta-nuevo">Hoy es {promoDeHoy.dia}</span>
                <h2 className="texto-sello">{promoDeHoy.titulo}</h2>
                <p className="texto-destacado">{promoDeHoy.detalle}</p>
              </div>
            </Col>
            <Col lg={7}>
              <h2>Promos de la semana</h2>
              <Table responsive>
                <tbody>
                  {promoPorDia.map((promo) => (
                    <tr key={promo.dia} className={promo.numero === hoy ? 'fila-hoy' : ''}>
                      <td>
                        <strong>{promo.dia}</strong>
                      </td>
                      <td>{promo.titulo}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Tarjetas de promociones */}
      <section className="seccion seccion-pergamino">
        <Container>
          <TituloSeccion titulo="Todas las promociones" />
          <Row xs={1} md={2} lg={3} className="g-4">
            {promociones.map((promo) => (
              <Col key={promo.id}>
                <div className="promo">
                  <div className="promo-foto">
                    <img src={promo.imagen} alt={promo.titulo} />
                    <span className="promo-insignia texto-sello">{promo.insignia}</span>
                  </div>
                  <div className="promo-cuerpo">
                    <h3>{promo.titulo}</h3>
                    <p>{promo.descripcion}</p>
                    <p className="texto-chico">
                      <i className="bi bi-clock"></i> {promo.vigencia}
                    </p>
                    {promo.codigo && (
                      <p className="promo-codigo">
                        Código: <strong>{promo.codigo}</strong>
                      </p>
                    )}
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Tarjeta de sellos */}
      <section className="seccion">
        <Container>
          <Row className="g-5 align-items-center">
            <Col lg={5}>
              <h2>Tarjeta de cliente frecuente</h2>
              <p className="texto-destacado">Por cada bebida te damos un sello. Con 10 sellos, tu siguiente bebida es gratis. Prueba la tarjeta de ejemplo: los sellos no se guardan.</p>
            </Col>
            <Col lg={7}>
              <div className="tarjeta-sellos">
                <p className="tarjeta-sellos-nombre texto-sello">La Cereza</p>
                <div className="casillas">
                  {casillas.map((numero) => (
                    <span key={numero} className={numero <= sellos ? 'casilla casilla-llena' : 'casilla'}>
                      {numero <= sellos ? <i className="bi bi-cup-hot-fill"></i> : numero}
                    </span>
                  ))}
                </div>
                <p className="tarjeta-sellos-texto">
                  {sellos === 10 ? '¡Tarjeta llena! Tu próxima bebida es gratis.' : 'Tienes ' + sellos + ' de 10 sellos'}
                </p>
                <div className="botones">
                  <button
                   
                    className="btn boton boton-miel"
                    onClick={() => setSellos(sellos + 1)}
                    disabled={sellos === 10}
                  >
                    Agregar sello
                  </button>
                  <button className="btn boton boton-claro" onClick={() => setSellos(0)}>
                    Empezar de nuevo
                  </button>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
}

export default Promociones;
