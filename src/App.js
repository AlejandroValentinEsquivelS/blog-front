import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Registro from './pages/Registro';
import DetallePost from './pages/DetallePost';
import CrearPost from './pages/CrearPost';
import Categorias from './pages/Categorias';
import Inicio from './pages/Inicio';
import CategoriaDetalle from './pages/CategoriaDetalle';  
import EditarPost from './pages/EditarPost';


function App() {
  return (
    <AuthProvider>
      <Router>
        <div style={styles.app}>
          <Navbar />
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/post/:id" element={<DetallePost />} />
            <Route path="/crear-post" element={<CrearPost />} />
            <Route path="/categorias" element={<Categorias />} />
            <Route path="/categorias/:id" element={<CategoriaDetalle />} />  
            <Route path="/editar-post/:id" element={<EditarPost />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5'
  }
};

export default App;