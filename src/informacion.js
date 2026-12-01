// Datos generales de la cafetería. Se usan en la barra de arriba, el pie de página y Contacto.
export const cafeteria = {
  nombre: 'La Cereza',
  descripcion:
    'Cafetería de especialidad. Compramos el grano directo a pequeñas fincas, lo tostamos cada semana y lo preparamos al momento.',
  direccion: 'Univalle',
  telefono: '62563630',
  correo: 'hola@lacereza-cafe.com',
  mapaUrl: 'https://www.google.com/maps?q=Univalle&z=16&output=embed',

  horarios: [
    { dias: 'Lunes a viernes', horas: '7:00 a 21:00' },
    { dias: 'Sábado', horas: '8:00 a 22:00' },
    { dias: 'Domingo', horas: '8:00 a 15:00' },
  ],

  redes: [
    { id: 'instagram', icono: 'bi-instagram', url: 'https://www.instagram.com/' },
    { id: 'facebook', icono: 'bi-facebook', url: 'https://www.facebook.com/' },
    { id: 'tiktok', icono: 'bi-tiktok', url: 'https://www.tiktok.com/' },
    { id: 'whatsapp', icono: 'bi-whatsapp', url: 'https://www.whatsapp.com/' },
  ],
};
