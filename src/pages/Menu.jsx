import { Container, Row, Col, Form } from 'react-bootstrap';
import { useState } from 'react';
import EncabezadoPagina from '../components/EncabezadoPagina';
import TarjetaProducto from '../components/TarjetaProducto';
import { productos } from '../catalogo';

const categorias = [
  { id: 'calientes', nombre: 'Cafés calientes', icono: 'bi-cup-hot' },
  { id: 'frios', nombre: 'Cafés fríos', icono: 'bi-snow2' },
  { id: 'tes', nombre: 'Tés e infusiones', icono: 'bi-flower1' },
  { id: 'desayunos', nombre: 'Desayunos', icono: 'bi-egg-fried' },
  { id: 'postres', nombre: 'Postres', icono: 'bi-cake2' },
];

const extras = [
  { id: 'leche-vegetal', texto: 'Leche de avena, almendra o coco', precio: 4 },
  { id: 'shot-extra', texto: 'Shot extra de espresso', precio: 5 },
  { id: 'jarabe', texto: 'Jarabe de vainilla, caramelo o avellana', precio: 4 },
];

function Menu() {
  const [categoria, setCategoria] = useState('todas');
  const [busqueda, setBusqueda] = useState('');

  // filter recorre el arreglo y conserva los productos que cumplen la condición.
  // Nos quedamos con los productos que son de la categoría elegida
  // y que tienen en su nombre lo que se escribió en el buscador
  const productosFiltrados = productos.filter((producto) => {
    const mismaCategoria = categoria === 'todas' || producto.categoria === categoria;
    const coincideNombre = producto.nombre.toLowerCase().includes(busqueda.toLowerCase());
    return mismaCategoria && coincideNombre;
  });

  return (
    <div>
      <EncabezadoPagina

        titulo="Menú"
        descripcion="Bebidas preparadas al momento, desayunos y postres caseros."
        imagen="/img/encabezados/menu.jpg"
      />

      <section className="seccion">
        <Container>
          <Form.Group controlId="menu-buscador" className="buscador">
            <Form.Label>
              <i className="bi bi-search"></i> Buscar
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Ej: latte, brownie..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </Form.Group>

          <div className="filtros d-flex flex-wrap gap-2">
            <button
             
              className={categoria === 'todas' ? 'filtro filtro-activo' : 'filtro'}
              onClick={() => setCategoria('todas')}
            >
              Todo
            </button>
            {categorias.map((cat) => (
              <button
                key={cat.id}
               
                className={categoria === cat.id ? 'filtro filtro-activo' : 'filtro'}
                onClick={() => setCategoria(cat.id)}
              >
                <i className={'bi ' + cat.icono}></i> {cat.nombre}
              </button>
            ))}
          </div>

          {/* map repite una tarjeta por producto; Row y Col ordenan la cuadrícula. */}
          <Row xs={1} sm={2} lg={3} xl={4} className="g-4">
            {productosFiltrados.map((producto) => (
              <Col key={producto.id}>
                <TarjetaProducto producto={producto} />
              </Col>
            ))}
          </Row>

          {productosFiltrados.length === 0 && (
            <p className="sin-resultados">
              No encontramos ese producto. Prueba con otra palabra.
            </p>
          )}
        </Container>
      </section>

      <section className="seccion seccion-pergamino">
        <Container>
          <h2>Extras para tu bebida</h2>
          <ul className="lista-extras">
            {extras.map((extra) => (
              <li key={extra.id}>
                <span>{extra.texto}</span>
                <span className="precio">+Bs {extra.precio}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
}

export default Menu;
