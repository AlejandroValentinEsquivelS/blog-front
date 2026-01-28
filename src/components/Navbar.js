import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>Mi Blog</Link>
        
        <div style={styles.menu}>
          <Link to="/" style={styles.link}>Inicio</Link>
          <Link to="/categorias" style={styles.link}>Categorías</Link>
          
          {user ? (
            <>
              {user.role === 'admin' && (
                <>
                  <Link to="/crear-post" style={styles.link}>Crear Post</Link>
                  <Link to="/admin" style={styles.link}>Admin</Link>
                </>
              )}
              <span style={styles.usuario}>Hola, {user.name}</span>
              <button onClick={logout} style={styles.boton}>Cerrar Sesión</button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.link}>Iniciar Sesión</Link>
              <Link to="/registro" style={styles.link}>Registrarse</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 2px 20px rgba(0, 0, 0, 0.1)',
    padding: '1rem 2rem',
    position: 'sticky',
    top: 0,
    zIndex: 1000
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    color: '#667eea',
    fontSize: '1.5rem',
    fontWeight: '700',
    textDecoration: 'none',
    transition: 'color 0.3s ease'
  },
  menu: {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center'
  },
  link: {
    color: '#4a5568',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'color 0.3s ease',
    fontSize: '0.95rem'
  },
  usuario: {
    color: '#667eea',
    fontWeight: '500',
    fontSize: '0.95rem'
  },
  boton: {
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    padding: '0.6rem 1.5rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '500',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
  }
};

export default Navbar;