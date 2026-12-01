import { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Login() {
  const [enviado, setEnviado] = useState(false);

  // Solo muestra un aviso. No guarda datos ni comprueba credenciales.
  function enviarFormulario(evento) {
    evento.preventDefault();
    setEnviado(true);
    evento.currentTarget.reset();
  }

  return (
    <section className="seccion seccion-pergamino">
      <Container>
        <Row className="justify-content-center align-items-center g-4">
          <Col md={6} lg={5}>
            <img src="/img/inicio/manos-taza.jpg" alt="Taza de café" className="foto-redondeada login-foto" />
          </Col>
          <Col md={6} lg={5}>
            <Card className="p-4 shadow-sm">
              <Card.Body>
                <h1 className="fs-1">Iniciar sesión</h1>
                <p>Bienvenido a La Cereza. Formulario de demostración.</p>
                {enviado && <Alert variant="success" dismissible onClose={() => setEnviado(false)}>Formulario completado. No se inició una sesión real.</Alert>}
                {/* Bootstrap organiza los campos y HTML valida los datos. */}
                <Form onSubmit={enviarFormulario}>
                  <Form.Group controlId="login-correo" className="mb-3">
                    <Form.Label>Correo electrónico</Form.Label>
                    <Form.Control type="email" placeholder="correo@ejemplo.com" required />
                  </Form.Group>
                  <Form.Group controlId="login-clave" className="mb-4">
                    <Form.Label>Contraseña</Form.Label>
                    <Form.Control type="password" placeholder="Contraseña de ejemplo" required />
                  </Form.Group>
                  <Button type="submit" className="boton boton-cereza w-100">Enviar</Button>
                </Form>
                <Link to="/" className="d-block mt-3">Volver al inicio</Link>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Login;
