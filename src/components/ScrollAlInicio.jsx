import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Cada vez que cambia la página, sube la pantalla hasta arriba
function ScrollAlInicio() {
  const ubicacion = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [ubicacion.pathname]);

  return null;
}

export default ScrollAlInicio;
