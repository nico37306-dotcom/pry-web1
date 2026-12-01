import { Container, Row, Col, Form, Alert, Accordion } from 'react-bootstrap';
import { useState } from 'react';
import EncabezadoPagina from '../components/EncabezadoPagina';
import TituloSeccion from '../components/TituloSeccion';
import { cafeteria } from '../informacion';

// Datos de la página Contacto

const asuntos = ['Consulta general', 'Pedido para un evento', 'Compra de café en grano', 'Sugerencias'];

const preguntas = [
  { id: 'leche-vegetal', pregunta: '¿Tienen leche vegetal?', respuesta: 'Sí: avena, almendra y coco, por Bs 4 extra.' },
  { id: 'wifi', pregunta: '¿Hay wifi para estudiar?', respuesta: 'Sí. La clave viene en tu ticket y hay enchufes en las mesas.' },
  { id: 'mascotas', pregunta: '¿Puedo ir con mi mascota?', respuesta: 'Sí, en la terraza.' },
  { id: 'pagos', pregunta: '¿Cómo puedo pagar?', respuesta: 'Efectivo, tarjeta o pago con QR.' },
];

function Contacto() {
  const [enviado, setEnviado] = useState(false);

  // El navegador valida los campos required antes de enviar.
  // preventDefault evita recargar la página; la confirmación es una simulación.
  function enviarMensaje(evento) {
    evento.preventDefault();
    setEnviado(true);
    evento.currentTarget.reset();
  }

  return (
    <div>
      <EncabezadoPagina

        titulo="Contacto"
        descripcion="Escríbenos, llámanos o ven a visitarnos."
        imagen="/img/encabezados/contacto.jpg"
      />

      {/* Datos */}
      <section className="seccion">
        <Container>
          <Row xs={1} sm={2} lg={4} className="g-4">
            <Col>
              <div className="dato">
                <i className="bi bi-geo-alt"></i>
                <h3>Visítanos</h3>
                <p>{cafeteria.direccion}</p>
              </div>
            </Col>
            <Col>
              <div className="dato">
                <i className="bi bi-telephone"></i>
                <h3>Llámanos</h3>
                <p>{cafeteria.telefono}</p>
              </div>
            </Col>
            <Col>
              <div className="dato">
                <i className="bi bi-envelope"></i>
                <h3>Escríbenos</h3>
                <p>{cafeteria.correo}</p>
              </div>
            </Col>
            <Col>
              <div className="dato">
                <i className="bi bi-clock"></i>
                <h3>Horario</h3>
                {cafeteria.horarios.map((h) => (
                  <p key={h.dias} className="texto-chico">
                    {h.dias}: {h.horas}
                  </p>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Formulario y mapa */}
      <section className="seccion seccion-pergamino">
        <Container>
          <Row className="g-5">
            <Col lg={6}>
              <h2>Envíanos un mensaje</h2>

              {enviado && (
                <Alert variant="success" onClose={() => setEnviado(false)} dismissible>
                  Formulario completado. Esta es una demostración; no se envió ningún mensaje.
                </Alert>
              )}

              <Form onSubmit={enviarMensaje}>
                <Form.Group className="mb-3" controlId="contacto-campo-nombre">
                  <Form.Label>Nombre</Form.Label>
                  <Form.Control type="text" required />

                </Form.Group>

                <Form.Group className="mb-3" controlId="contacto-campo-correo">
                  <Form.Label>Correo</Form.Label>
                  <Form.Control type="email" required />

                </Form.Group>

                <Form.Group className="mb-3" controlId="contacto-campo-asunto">
                  <Form.Label>Asunto</Form.Label>
                  <Form.Select>
                    {asuntos.map((asunto) => (
                      <option key={asunto}>{asunto}</option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-4" controlId="contacto-campo-mensaje">
                  <Form.Label>Mensaje</Form.Label>
                  <Form.Control as="textarea" rows={5} required />

                </Form.Group>

                <button type="submit" className="btn boton boton-cereza">
                  Enviar mensaje
                </button>
              </Form>
            </Col>

            <Col lg={6}>
              <h2>Cómo llegar</h2>
              <iframe className="mapa" src={cafeteria.mapaUrl} title="Mapa de Univalle"></iframe>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Preguntas frecuentes */}
      <section className="seccion">
        <Container className="preguntas">
          <TituloSeccion titulo="Preguntas frecuentes" />
          <Accordion>
            {preguntas.map((item) => (
              <Accordion.Item key={item.id} eventKey={item.id}>
                <Accordion.Header>{item.pregunta}</Accordion.Header>
                <Accordion.Body>{item.respuesta}</Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        </Container>
      </section>
    </div>
  );
}

export default Contacto;
