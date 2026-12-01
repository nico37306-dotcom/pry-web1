import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// Card de Bootstrap: el mismo diseño se repite para cada producto.
function TarjetaProducto({ producto }) {
  const etiquetas = { vegano: 'Vegano', 'sin-gluten': 'Sin gluten', nuevo: 'Nuevo', favorito: 'Favorito' };

  return (
    <Card className="tarjeta-producto h-100">
      <div className="tarjeta-producto-foto">
        <Card.Img variant="top" src={producto.imagen} alt={producto.nombre} />
        <div className="tarjeta-producto-etiquetas">
          {producto.etiquetas.map(etiqueta => (
            <span key={etiqueta} className={'badge etiqueta etiqueta-' + etiqueta}>{etiquetas[etiqueta]}</span>
          ))}
        </div>
      </div>
      <Card.Body className="tarjeta-producto-cuerpo d-flex flex-column">
        <div className="tarjeta-producto-cabecera">
          <h3>{producto.nombre}</h3>
          <span className="precio">Bs {producto.precio}</span>
        </div>
        <Card.Text className="texto-chico">{producto.descripcion}</Card.Text>
        {/* Link lleva al formulario con el producto seleccionado. */}
        <Link to={'/pedidos/' + producto.id} className="btn boton boton-cereza mt-auto align-self-start">Pedir</Link>
      </Card.Body>
    </Card>
  );
}

export default TarjetaProducto;
