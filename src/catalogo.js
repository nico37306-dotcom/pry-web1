// Arreglo de productos. Para agregar otro, copia una fila y cambia sus datos.
export const productos = [
  // Cafés calientes
  { id: 'espresso', nombre: 'Espresso', categoria: 'calientes', descripcion: 'Un shot corto e intenso. Notas de cacao y panela.', precio: 12, imagen: '/img/menu/espresso.jpg', etiquetas: [], },
  { id: 'americano', nombre: 'Americano', categoria: 'calientes', descripcion: 'Espresso con agua caliente. Suave, para tomar sin prisa.', precio: 14, imagen: '/img/menu/americano.jpg', etiquetas: [], },
  { id: 'cortado', nombre: 'Cortado', categoria: 'calientes', descripcion: 'Espresso con un toque de leche, servido en vaso de vidrio.', precio: 15, imagen: '/img/menu/cortado.jpg', etiquetas: [], },
  { id: 'capuchino', nombre: 'Capuchino', categoria: 'calientes', descripcion: 'Espresso, leche vaporizada y bastante espuma. El clásico de la casa.', precio: 18, imagen: '/img/menu/capuchino.jpg', etiquetas: ['favorito'], destacado: true, },
  { id: 'latte-vainilla', nombre: 'Latte de vainilla', categoria: 'calientes', descripcion: 'Doble espresso, leche cremosa y jarabe de vainilla.', precio: 22, imagen: '/img/menu/latte-vainilla.jpg', etiquetas: ['nuevo'], },

  // Cafés fríos
  { id: 'cold-brew', nombre: 'Cold brew con avena', categoria: 'frios', descripcion: 'Café reposado en frío por 18 horas, con leche de avena.', precio: 24, imagen: '/img/menu/cold-brew.jpg', etiquetas: ['vegano'], },
  { id: 'iced-latte', nombre: 'Iced latte', categoria: 'frios', descripcion: 'Doble espresso sobre hielo y leche fría.', precio: 22, imagen: '/img/menu/iced-latte.jpg', etiquetas: [], },
  { id: 'frappe-galleta', nombre: 'Frappé de galleta', categoria: 'frios', descripcion: 'Café, leche, hielo y galleta de chocolate, con crema batida.', precio: 28, imagen: '/img/menu/frappe-galleta.jpg', etiquetas: ['favorito'], destacado: true, },
  { id: 'moca-helado', nombre: 'Moca helado', categoria: 'frios', descripcion: 'Espresso, chocolate amargo y leche fría con hielo.', precio: 25, imagen: '/img/menu/moca-helado.jpg', etiquetas: [], },

  // Tés e infusiones
  { id: 'matcha-latte', nombre: 'Matcha latte', categoria: 'tes', descripcion: 'Té verde matcha batido a mano con leche.', precio: 24, imagen: '/img/menu/matcha-latte.jpg', etiquetas: ['nuevo'], },
  { id: 'chai-latte', nombre: 'Chai latte', categoria: 'tes', descripcion: 'Té negro con canela, clavo y jengibre, con leche vaporizada.', precio: 20, imagen: '/img/menu/chai-latte.jpg', etiquetas: [], },
  { id: 'infusion-hierbas', nombre: 'Infusión de hierbas', categoria: 'tes', descripcion: 'Manzanilla, hierbabuena y cedrón. Sin cafeína.', precio: 12, imagen: '/img/menu/infusion-hierbas.jpg', etiquetas: ['vegano', 'sin-gluten'], },
  { id: 'te-helado-limon', nombre: 'Té helado de limón', categoria: 'tes', descripcion: 'Té negro frío con limón y un poco de miel.', precio: 15, imagen: '/img/menu/te-helado-limon.jpg', etiquetas: ['sin-gluten'], },
  { id: 'infusion-frutos-rojos', nombre: 'Infusión de frutos rojos', categoria: 'tes', descripcion: 'Jamaica, frutilla y frambuesa, servida con hielo.', precio: 16, imagen: '/img/menu/infusion-frutos-rojos.jpg', etiquetas: ['vegano', 'sin-gluten'], },

  // Desayunos
  { id: 'tostada-aguacate', nombre: 'Tostada de palta', categoria: 'desayunos', descripcion: 'Pan de masa madre, palta, huevo duro y semillas.', precio: 32, imagen: '/img/menu/tostada-aguacate.jpg', etiquetas: ['favorito'], destacado: true, },
  { id: 'hot-cakes', nombre: 'Panqueques con miel', categoria: 'desayunos', descripcion: 'Tres panqueques con plátano, miel y mantequilla.', precio: 28, imagen: '/img/menu/hot-cakes.jpg', etiquetas: [], },
  { id: 'pan-frances', nombre: 'Pan francés con frutos rojos', categoria: 'desayunos', descripcion: 'Pan dorado con arándanos, plátano y azúcar impalpable.', precio: 30, imagen: '/img/menu/pan-frances.jpg', etiquetas: [], },
  { id: 'parfait-yogurt', nombre: 'Yogurt con frutilla', categoria: 'desayunos', descripcion: 'Yogurt natural, frutillas frescas y granola de la casa.', precio: 22, imagen: '/img/menu/parfait-yogurt.jpg', etiquetas: [], },
  { id: 'tostada-huevo', nombre: 'Tostada con huevo frito', categoria: 'desayunos', descripcion: 'Pan de masa madre, huevo frito, palta y pimienta.', precio: 26, imagen: '/img/menu/tostada-huevo.jpg', etiquetas: [], },

  // Postres
  { id: 'croissant', nombre: 'Croissant', categoria: 'postres', descripcion: 'Horneado cada mañana. Solo o con jamón y queso (+Bs 6).', precio: 12, imagen: '/img/menu/croissant.jpg', etiquetas: ['favorito'], destacado: true, },
  { id: 'cheesecake-arandanos', nombre: 'Cheesecake de arándanos', categoria: 'postres', descripcion: 'Base de galleta, queso crema horneado y arándanos.', precio: 24, imagen: '/img/menu/cheesecake-arandanos.jpg', etiquetas: [], },
  { id: 'brownie', nombre: 'Brownie', categoria: 'postres', descripcion: 'De chocolate amargo con nuez. Con helado +Bs 8.', precio: 16, imagen: '/img/menu/brownie.jpg', etiquetas: [], },
  { id: 'galletas', nombre: 'Galletas con chispas', categoria: 'postres', descripcion: 'Dos galletas grandes con chispas de chocolate.', precio: 12, imagen: '/img/menu/galletas.jpg', etiquetas: [], },
  { id: 'pastel-chocolate', nombre: 'Torta de chocolate', categoria: 'postres', descripcion: 'Tres capas de bizcocho de cacao con ganache.', precio: 25, imagen: '/img/menu/pastel-chocolate.jpg', etiquetas: ['nuevo'], },
];
