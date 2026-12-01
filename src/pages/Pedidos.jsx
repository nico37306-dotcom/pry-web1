import { Container, Row, Col, Form } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { useState } from 'react';
import EncabezadoPagina from '../components/EncabezadoPagina';
import { productos } from '../catalogo';
import { horas } from '../horarios';
import { cafeteria } from '../informacion';

function Pedidos() {
  const [nombre, setNombre] = useState('');
  const { id } = useParams();
  const inicial = productos.find(p => p.id === id);
  const [productoId, setProductoId] = useState(inicial ? inicial.id : 'capuchino');
  const [cantidad, setCantidad] = useState(1);
  const [hora, setHora] = useState('');
  const [enviado, setEnviado] = useState(false);

  // Buscamos el producto elegido para mostrar su foto y calcular el total
  const producto = productos.find((p) => p.id === productoId);
  const total = producto.precio * cantidad;

  // El navegador valida los campos required antes de enviar.
  // preventDefault evita recargar la página; la confirmación es una simulación.
  function enviarPedido(evento) {
    evento.preventDefault();
    setEnviado(true);
  }

  function nuevoPedido() {
    setNombre('');
    setProductoId('capuchino');
    setCantidad(1);
    setHora('');
    setEnviado(false);
  }

  return (
    <div>
      <EncabezadoPagina

        titulo="Pedidos"
        descripcion="Pide desde aquí y pasa a recogerlo sin hacer fila."
        imagen="/img/encabezados/pedidos.jpg"
      />

      <section className="seccion">
        <Container>
          {enviado ? (
            <div className="pedido-listo">
              <i className="bi bi-bag-check-fill"></i>
              <h2>¡Pedido de ejemplo, {nombre}!</h2>
              <p className="texto-destacado">
                {cantidad} x {producto.nombre}. Hora elegida: {hora}, en {cafeteria.direccion}. No se realizó una compra real.
              </p>
              <p className="precio">Total: Bs {total}</p>
              <button className="btn boton boton-verde" onClick={nuevoPedido}>
                Hacer otro pedido
              </button>
            </div>
          ) : (
            <Row className="g-5">
              <Col lg={7}>
                <h2>Arma tu pedido</h2>
                <Form onSubmit={enviarPedido}>
                  <Form.Group className="mb-3" controlId="pedidos-campo-nombre">
                    <Form.Label>Tu nombre</Form.Label>
                    <Form.Control type="text" required value={nombre} onChange={(e) => setNombre(e.target.value)} />

                  </Form.Group>

                  <Form.Group className="mb-3" controlId="pedidos-campo-telefono">
                    <Form.Label>Teléfono</Form.Label>
                    <Form.Control type="tel" required placeholder="7xxxxxxx" />

                  </Form.Group>

                  <Row>
                    <Form.Group as={Col} md={8} className="mb-3" controlId="pedidos-campo-producto">
                      <Form.Label>Producto</Form.Label>
                      <Form.Select value={productoId} onChange={(e) => setProductoId(e.target.value)}>
                        {productos.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.nombre} - Bs {p.precio}
                          </option>
                        ))}
                      </Form.Select>
                    </Form.Group>

                    <Form.Group as={Col} md={4} className="mb-3" controlId="pedidos-campo-cantidad">
                      <Form.Label>Cantidad</Form.Label>
                      <Form.Control
                        type="number"
                        required
                        min="1"
                        max="10"
                        value={cantidad}
                        onChange={(e) => setCantidad(Number(e.target.value))}
                      />
                    </Form.Group>
                  </Row>

                  <Row>
                    <Form.Group as={Col} md={6} className="mb-4" controlId="pedidos-campo-hora">
                      <Form.Label>Hora para recoger</Form.Label>
                      <Form.Select required value={hora} onChange={(e) => setHora(e.target.value)}>
                        <option value="">Elige una hora</option>
                        {horas.map((h) => (
                          <option key={h}>{h}</option>
                        ))}
                      </Form.Select>

                    </Form.Group>

                    <Form.Group as={Col} md={6} className="mb-4" controlId="pedidos-campo-pago">
                      <Form.Label>Forma de pago</Form.Label>
                      <Form.Select>
                        <option>Efectivo</option>
                        <option>QR</option>
                        <option>Tarjeta</option>
                      </Form.Select>
                    </Form.Group>
                  </Row>

                  <button type="submit" className="btn boton boton-cereza">
                    <i className="bi bi-bag"></i> Enviar pedido
                  </button>
                </Form>
              </Col>

              {/* Resumen: cambia solo cuando se elige otro producto o cantidad */}
              <Col lg={5}>
                <div className="resumen">
                  <img src={producto.imagen} alt={producto.nombre} />
                  <div className="resumen-texto">
                    <h3>{producto.nombre}</h3>
                    <p>{producto.descripcion}</p>
                    <p>
                      Bs {producto.precio} x {cantidad}
                    </p>
                    <p className="precio">
                      Total: Bs {total}
                    </p>
                  </div>
                </div>
              </Col>
            </Row>
          )}
        </Container>
      </section>
    </div>
  );
}

export default Pedidos;
