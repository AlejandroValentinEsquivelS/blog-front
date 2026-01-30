import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  // Determinamos el texto del enlace "Registrarse"
  const textoRegistro = !user 
    ? 'Registrarse' 
    : (user.role === 'admin' ? 'Registrar nuevo usuario' : null);

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>Mi Blog</Link>
        
        <div style={styles.menu}>
          <Link to="/" style={styles.link}>Inicio</Link>
          <Link to="/categorias" style={styles.link}>Categorías</Link>
          
          {/* Solo visible para admin */}
          {user && user.role === 'admin' && (
            <Link to="/crear-post" style={styles.link}>Crear Post</Link>
          )}

          

          {/* Iniciar Sesión → solo cuando NO hay sesión */}
          {!user && (
            <Link to="/login" style={styles.link}>Iniciar Sesión</Link>
          )}

          {/* Enlace de registro → solo cuando corresponde */}
          {textoRegistro && (
            <Link to="/registro" style={styles.link}>
              {textoRegistro}
            </Link>
          )}
          {/* Saludo + cerrar sesión → cuando hay cualquier usuario logueado */}
          {user && (
            <>
              <span style={styles.usuario}>Hola, {user.name}</span>
              <button onClick={logout} style={styles.boton}>Cerrar Sesión</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: '#000000',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 2px 20px rgba(255, 255, 255, 0.1)',
    padding: '1rem 2rem',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    borderBottom: '1px solid #222'
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    color: '#ffffff',
    fontSize: '1.5rem',
    fontWeight: '700',
    textDecoration: 'none',
    transition: 'color 0.3s ease',
    textShadow: '0 0 10px rgba(255, 255, 255, 0.3)'
  },
  menu: {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center',
    flexWrap: 'wrap'  // por si la pantalla es muy pequeña
  },
  link: {
    color: '#e0e0e0',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'color 0.3s ease',
    fontSize: '0.95rem'
  },
  usuario: {
    color: '#ffffff',
    fontWeight: '500',
    fontSize: '0.95rem'
  },
  boton: {
    background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
    color: 'white',
    border: '2px solid #ef4444',
    padding: '0.6rem 1.5rem',
    borderRadius: '25px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(220, 38, 38, 0.4)',
    textTransform: 'uppercase',
    fontSize: '0.85rem',
    letterSpacing: '0.5px'
  }
};

export default Navbar;