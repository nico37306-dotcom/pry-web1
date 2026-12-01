import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import PieDePagina from './components/PieDePagina';
import ScrollAlInicio from './components/ScrollAlInicio';
import Inicio from './pages/Inicio';
import Menu from './pages/Menu';
import NuestroCafe from './pages/NuestroCafe';
import Promociones from './pages/Promociones';
import Pedidos from './pages/Pedidos';
import Nosotros from './pages/Nosotros';
import Eventos from './pages/Eventos';
import Reservas from './pages/Reservas';
import Contacto from './pages/Contacto';
import Login from './pages/Login';
import './App.css';

function App() {
  return (
    <>
      <ScrollAlInicio />
      <Navbar />

      {/* Cada ruta muestra la página correspondiente, con la misma barra y pie de página */}
      <main>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/nuestro-cafe" element={<NuestroCafe />} />
        <Route path="/promociones" element={<Promociones />} />
        <Route path="/pedidos" element={<Pedidos key="general" />} />
        <Route path="/pedidos/:id" element={<Pedidos key="producto" />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/eventos" element={<Eventos />} />
        <Route path="/reservas" element={<Reservas />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </main>

      <PieDePagina />
    </>
  );
}

export default App;
