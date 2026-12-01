# La Cereza - proyecto React

Frontend de una cafetería. React, Vite, React Router y React Bootstrap.

## Cómo abrir en Visual Studio Code

1. Descomprime el ZIP y abre la carpeta La_Cereza_React (la que contiene package.json).
2. Abre una terminal en VS Code (Terminal > Nueva terminal).
3. Ejecuta `npm install` para instalar las dependencias. Necesitas Node.js (se recomienda 22 LTS) y conexión a Internet para esta primera instalación.
4. Ejecuta `npm run dev` y abre la dirección que muestra Vite, normalmente http://localhost:5173.
5. Para detener el servidor presiona Ctrl+C. Para generar la versión de producción ejecuta `npm run build`.

## Organización

- `main.jsx`: monta React en el div root de index.html y carga Bootstrap.
- `App.jsx`: muestra la barra de navegación, las rutas y el pie de página.
- `pages/`: Inicio, Menu, NuestroCafe, Promociones, Pedidos, Nosotros, Eventos, Reservas, Contacto y Login.
- `components/`: Navbar, PieDePagina, EncabezadoPagina, TituloSeccion, TarjetaProducto y ScrollAlInicio.
- `catalogo.js`: arreglo JavaScript de los 24 productos del menú, compartido por Inicio, Menu y Pedidos.
- `informacion.js` y `horarios.js`: datos y horarios compartidos.
- `index.css`: colores, tipografías, botones y estilos generales.
- `App.css`: estilos de cada sección y de los componentes.
- `public/img/`: las 61 fotografías originales, y en public están el logo y el icono originales.

## Cómo modificarlo

Para agregar una página, crea un componente JSX en pages, impórtalo en App.jsx, agrega un Route y agrega un Nav.Link en Navbar.jsx. Si quieres que salga en el pie de página, agrega también un Link en PieDePagina.jsx.

Para agregar un producto, guarda su foto en public/img/menu, copia un registro del arreglo de catalogo.js y cambia el id, nombre, categoría, descripción, precio, ruta de imagen y etiquetas. Las tarjetas se muestran usando map y comparten el diseño del componente TarjetaProducto. La lista de pedidos también usa ese arreglo. Las categorías se definen en Menu.jsx.

Las páginas usan componentes comunes de React Bootstrap: Container, Row, Col, Card, Navbar, Carousel, Form, Modal, Accordion, Button, Table y Alert. Los colores y tamaños se modifican desde CSS. Los comentarios indican la función de las partes principales.

## Funciones de demostración

El buscador y los filtros, las rutas, los acordeones, el carrusel, el selector de productos y el cálculo del precio funcionan en el frontend. Los formularios, la tarjeta de sellos y las inscripciones son simulaciones: no hay servidor, base de datos, autenticación, pagos ni almacenamiento persistente. El mapa, las fuentes externas y los enlaces de redes sociales requieren Internet. Los enlaces sociales generales son los mismos del sitio original.

El único JSON incluido es package.json, que npm requiere para instalar y ejecutar el proyecto. No se utiliza JSON para almacenar o cargar contenido del sitio. No se incluyen node_modules ni dist: se generan con npm.
