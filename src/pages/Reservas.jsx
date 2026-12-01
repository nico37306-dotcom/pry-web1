import { Container, Row, Col, Form } from 'react-bootstrap';
import { useState } from 'react';
import EncabezadoPagina from '../components/EncabezadoPagina';
import { horas } from '../horarios';
import { cafeteria } from '../informacion';

// Datos de la página Reservas

const zonas = [
  { id: 'salon', nombre: 'Salón', imagen: '/img/reservas/salon.jpg', descripcion: 'Mesas para 2 a 6 personas.' },
  { id: 'terraza', nombre: 'Terraza', imagen: '/img/reservas/terraza.jpg', descripcion: 'Al aire libre, con plantas.' },
  { id: 'barra', nombre: 'Barra', imagen: '/img/reservas/barra.jpg', descripcion: 'Para 1 o 2 personas.' },
];

const politicas = [
  'Guardamos tu mesa 15 minutos después de la hora.',
  'Puedes cancelar hasta 2 horas antes.',
  'Para grupos de más de 10 personas, llámanos.',
];

function Reservas() {
  const [nombre, setNombre] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [personas, setPersonas] = useState('2');
  const [zona, setZona] = useState('Salón');
  const [enviado, setEnviado] = useState(false);

  // El navegador valida los campos required antes de enviar.
  // preventDefault evita recargar la página; la confirmación es una simulación.
  function enviarReserva(evento) {
    evento.preventDefault();
    setEnviado(true);
  }

  function nuevaReserva() {
    setNombre('');
    setFecha('');
    setHora('');
    setPersonas('2');
    setZona('Salón');
    setEnviado(false);
  }

  return (
    <div>
      <EncabezadoPagina

        titulo="Reservas"
        descripcion="Aparta tu mesa en un minuto."
        imagen="/img/encabezados/reservas.jpg"
      />

      <section className="seccion">
        <Container>
          <Row className="g-5">
            <Col lg={8}>
              {enviado ? (
                <div className="confirmacion">
                  <i className="bi bi-check-circle-fill"></i>
                  <h2>¡Solicitud de reserva de ejemplo!</h2>
                  <p className="texto-destacado">Gracias, {nombre}. Estos son los datos de tu solicitud simulada.</p>
                  <ul className="resumen-reserva">
                    <li>
                      <strong>Fecha:</strong> {fecha}
                    </li>
                    <li>
                      <strong>Hora:</strong> {hora}
                    </li>
                    <li>
                      <strong>Personas:</strong> {personas}
                    </li>
                    <li>
                      <strong>Zona:</strong> {zona}
                    </li>
                  </ul>
                  <button className="btn boton boton-verde" onClick={nuevaReserva}>
                    Hacer otra reserva
                  </button>
                </div>
              ) : (
                <Form onSubmit={enviarReserva}>
                  <Row className="g-3 mb-4">
                    <Form.Group as={Col} md={6} controlId="reservas-campo-nombre">
                      <Form.Label>Nombre</Form.Label>
                      <Form.Control type="text" required value={nombre} onChange={(e) => setNombre(e.target.value)} />

                    </Form.Group>

                    <Form.Group as={Col} md={6} controlId="reservas-campo-telefono">
                      <Form.Label>Teléfono</Form.Label>
                      <Form.Control type="tel" required placeholder="7xxxxxxx" />

                    </Form.Group>

                    <Form.Group as={Col} md={4} controlId="reservas-campo-fecha">
                      <Form.Label>Fecha</Form.Label>
                      <Form.Control type="date" required value={fecha} onChange={(e) => setFecha(e.target.value)} />

                    </Form.Group>

                    <Form.Group as={Col} md={4} controlId="reservas-campo-hora">
                      <Form.Label>Hora</Form.Label>
                      <Form.Select required value={hora} onChange={(e) => setHora(e.target.value)}>
                        <option value="">Elige</option>
                        {horas.map((h) => (
                          <option key={h}>{h}</option>
                        ))}
                      </Form.Select>

                    </Form.Group>

                    <Form.Group as={Col} md={4} controlId="reservas-campo-personas">
                      <Form.Label>Personas</Form.Label>
                      <Form.Select value={personas} onChange={(e) => setPersonas(e.target.value)}>
                        <option>1</option>
                        <option>2</option>
                        <option>3</option>
                        <option>4</option>
                        <option>5</option>
                        <option>6</option>
                      </Form.Select>
                    </Form.Group>
                  </Row>

                  <p className="form-label">Zona</p>
                  <Row xs={1} md={3} className="g-3 mb-4">
                    {zonas.map((z) => (
                      <Col key={z.id}>
                        <label className={zona === z.nombre ? 'zona zona-elegida' : 'zona'}>
                          <img src={z.imagen} alt={z.nombre} />
                          <span className="zona-texto">
                            <input type="radio" name="zona" checked={zona === z.nombre} onChange={() => setZona(z.nombre)} />{' '}
                            <strong>{z.nombre}</strong>
                            <br />
                            <span className="texto-chico">{z.descripcion}</span>
                          </span>
                        </label>
                      </Col>
                    ))}
                  </Row>

                  <button type="submit" className="btn boton boton-cereza">
                    Confirmar reserva
                  </button>
                </Form>
              )}
            </Col>

            <Col lg={4}>
              <div className="panel">
                <h3>Horario</h3>
                {cafeteria.horarios.map((h) => (
                  <p key={h.dias}>
                    <strong>{h.dias}:</strong> {h.horas}
                  </p>
                ))}
              </div>
              <div className="panel">
                <h3>Antes de reservar</h3>
                <ul>
                  {politicas.map((politica) => (
                    <li key={politica}>{politica}</li>
                  ))}
                </ul>
              </div>
              <div className="panel panel-verde">
                <h3>¿Prefieres llamar?</h3>
                <p className="telefono texto-sello">{cafeteria.telefono}</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
}

export default Reservas;
