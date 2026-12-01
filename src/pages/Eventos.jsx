import { Container, Modal, Form } from 'react-bootstrap';
import { useState } from 'react';
import EncabezadoPagina from '../components/EncabezadoPagina';

// Datos de la página Eventos. Precio en Bs (0 = gratis).
// Si "inscritos" es igual a "cupo", el evento sale como lleno.

const tiposEvento = [
  { id: 'catas', nombre: 'Catas' },
  { id: 'talleres', nombre: 'Talleres' },
  { id: 'musica', nombre: 'Música' },
  { id: 'comunidad', nombre: 'Comunidad' },
];

const eventos = [
  { id: 'cata', titulo: 'Cata de cafés de origen', tipo: 'catas', dia: '05', mes: 'Dic', hora: '10:00', cupo: 12, inscritos: 7, precio: 60, imagen: '/img/eventos/cata.jpg', descripcion: 'Prueba cuatro cafés diferentes y aprende a reconocer sus sabores.', },
  { id: 'latte-art', titulo: 'Taller de arte latte', tipo: 'talleres', dia: '12', mes: 'Dic', hora: '11:00', cupo: 8, inscritos: 6, precio: 150, imagen: '/img/eventos/latte-art.jpg', descripcion: 'Aprende a dibujar un corazón y una hoja en la espuma de la leche.', },
  { id: 'jazz', titulo: 'Noche de jazz', tipo: 'musica', dia: '12', mes: 'Dic', hora: '19:30', cupo: 40, inscritos: 22, precio: 0, imagen: '/img/eventos/jazz.jpg', descripcion: 'Música en vivo en la terraza. Entrada libre con registro.', },
  { id: 'reposteria', titulo: 'Taller de repostería navideña', tipo: 'talleres', dia: '19', mes: 'Dic', hora: '10:00', cupo: 10, inscritos: 10, precio: 180, imagen: '/img/eventos/reposteria.jpg', descripcion: 'Galletas y panetón con nuestra pastelera. Te llevas lo que horneas.', },
  { id: 'filtrados', titulo: 'Métodos de filtrado', tipo: 'talleres', dia: '09', mes: 'Ene', hora: '10:00', cupo: 10, inscritos: 3, precio: 100, imagen: '/img/eventos/filtrados.jpg', descripcion: 'Compara V60, Chemex y prensa francesa con el mismo café.', },
  { id: 'club-lectura', titulo: 'Club de lectura', tipo: 'comunidad', dia: '16', mes: 'Ene', hora: '17:00', cupo: 15, inscritos: 9, precio: 0, imagen: '/img/eventos/club-lectura.jpg', descripcion: 'Trae tu libro favorito. Nosotros ponemos el té y el café.', },
];

function Eventos() {
  const [tipo, setTipo] = useState('todos');
  const [eventoElegido, setEventoElegido] = useState(null); // null = ventana cerrada
  const [inscrito, setInscrito] = useState(false);
  const [nombre, setNombre] = useState('');

  // filter muestra solamente los eventos del tipo seleccionado.
  const eventosFiltrados = eventos.filter((evento) => tipo === 'todos' || evento.tipo === tipo);

  function abrirVentana(evento) {
    setEventoElegido(evento);
    setInscrito(false);
    setNombre('');
  }

  function inscribirse(e) {
    e.preventDefault();
    setInscrito(true);
  }

  return (
    <div>
      <EncabezadoPagina

        titulo="Eventos"
        descripcion="Catas, talleres y música en vivo. Los cupos son pocos."
        imagen="/img/encabezados/eventos.jpg"
      />

      <section className="seccion">
        <Container>
          <div className="filtros d-flex flex-wrap gap-2">
            <button
             
              className={tipo === 'todos' ? 'filtro filtro-activo' : 'filtro'}
              onClick={() => setTipo('todos')}
            >
              Todos
            </button>
            {tiposEvento.map((t) => (
              <button
                key={t.id}
               
                className={tipo === t.id ? 'filtro filtro-activo' : 'filtro'}
                onClick={() => setTipo(t.id)}
              >
                {t.nombre}
              </button>
            ))}
          </div>

          {eventosFiltrados.map((evento) => {
            const lugaresLibres = evento.cupo - evento.inscritos;

            return (
              <article key={evento.id} className="evento">
                <div className="evento-fecha">
                  <span className="evento-dia texto-sello">{evento.dia}</span>
                  <span>{evento.mes}</span>
                </div>

                <img className="evento-imagen" src={evento.imagen} alt={evento.titulo} />

                <div>
                  <h2 className="evento-titulo">{evento.titulo}</h2>
                  <p>{evento.descripcion}</p>
                  <p className="texto-chico">
                    <i className="bi bi-clock"></i> {evento.hora}
                  </p>
                </div>

                <div className="evento-derecha">
                  <p className="precio">{evento.precio === 0 ? 'Gratis' : 'Bs ' + evento.precio}</p>
                  <p className="texto-chico">{lugaresLibres > 0 ? 'Quedan ' + lugaresLibres + ' lugares' : 'Cupo lleno'}</p>
                  <button
                   
                    className="btn boton boton-cereza"
                    disabled={lugaresLibres === 0}
                    onClick={() => abrirVentana(evento)}
                  >
                    Inscribirme
                  </button>
                </div>
              </article>
            );
          })}
        </Container>
      </section>

      {/* Ventana para inscribirse */}
      <Modal show={eventoElegido !== null} onHide={() => setEventoElegido(null)} centered>
        {eventoElegido !== null && (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{eventoElegido.titulo}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              {inscrito ? (
                <div className="evento-gracias">
                  <i className="bi bi-check-circle-fill"></i>
                  <h3>¡Listo, {nombre}!</h3>
                  <p>
                    Inscripción de ejemplo para el {eventoElegido.dia} de {eventoElegido.mes} a las {eventoElegido.hora}. No se reservó un cupo real.
                  </p>
                </div>
              ) : (
                <Form onSubmit={inscribirse}>
                  <Form.Group className="mb-3" controlId="eventos-campo-nombre">
                    <Form.Label>Tu nombre</Form.Label>
                    <Form.Control type="text" required value={nombre} onChange={(e) => setNombre(e.target.value)} />
                  </Form.Group>
                  <Form.Group className="mb-4" controlId="eventos-campo-telefono">
                    <Form.Label>Teléfono</Form.Label>
                    <Form.Control type="tel" required />
                  </Form.Group>
                  <button type="submit" className="btn boton boton-cereza">
                    Confirmar
                  </button>
                </Form>
              )}
            </Modal.Body>
          </>
        )}
      </Modal>
    </div>
  );
}

export default Eventos;
