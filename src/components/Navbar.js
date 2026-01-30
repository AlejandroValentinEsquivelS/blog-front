import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [menuAbierto, setMenuAbierto] = useState(false);

  const textoRegistro = !user 
    ? 'Registrarse' 
    : (user.role === 'admin' ? 'Registrar nuevo usuario' : null);

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>Mi Blog</Link>
        
        <button 
          onClick={() => setMenuAbierto(!menuAbierto)} 
          style={styles.hamburguesa}
          aria-label="Menú"
        >
          <span style={menuAbierto ? {...styles.lineaHamb, ...styles.lineaHamb1Activa} : styles.lineaHamb}></span>
          <span style={menuAbierto ? {...styles.lineaHamb, ...styles.lineaHamb2Activa} : styles.lineaHamb}></span>
          <span style={menuAbierto ? {...styles.lineaHamb, ...styles.lineaHamb3Activa} : styles.lineaHamb}></span>
        </button>

        <div style={styles.menu} className={menuAbierto ? 'menu-abierto' : ''}>
          <Link to="/" style={styles.link} onClick={() => setMenuAbierto(false)}>Inicio</Link>
          <Link to="/categorias" style={styles.link} onClick={() => setMenuAbierto(false)}>Categorías</Link>
          
          {user && user.role === 'admin' && (
            <Link to="/crear-post" style={styles.link} onClick={() => setMenuAbierto(false)}>Crear Post</Link>
          )}

          {!user && (
            <Link to="/login" style={styles.link} onClick={() => setMenuAbierto(false)}>Iniciar Sesión</Link>
          )}

          {textoRegistro && (
            <Link to="/registro" style={styles.link} onClick={() => setMenuAbierto(false)}>
              {textoRegistro}
            </Link>
          )}
          {user && (
            <>
              <span style={styles.usuario}>Hola, {user.name}</span>
              <button onClick={() => { logout(); setMenuAbierto(false); }} style={styles.boton}>Cerrar Sesión</button>
            </>
          )}
        </div>
      </div>

      <style>{`
        @media (min-width: 769px) {
          nav button[aria-label="Menú"] {
            display: none !important;
          }
        }
        
        @media (max-width: 768px) {
          nav button[aria-label="Menú"] {
            display: flex !important;
          }
          
          nav > div > div:last-child {
            display: none !important;
            flex-direction: column !important;
            position: absolute !important;
            top: 100% !important;
            left: 0 !important;
            right: 0 !important;
            background-color: #000000 !important;
            padding: 1.5rem 1rem !important;
            gap: 1.2rem !important;
            border-bottom: 1px solid #222 !important;
            align-items: stretch !important;
          }
          
          nav > div > div.menu-abierto {
            display: flex !important;
          }
          
          nav > div > div:last-child a {
            color: #e0e0e0 !important;
            text-decoration: none !important;
            font-weight: 500 !important;
            font-size: 0.95rem !important;
            padding: 0.5rem 0 !important;
          }
          
          nav > div > div:last-child span {
            color: #ffffff !important;
            font-weight: 500 !important;
            font-size: 0.95rem !important;
            padding: 0.5rem 0 !important;
          }
          
          nav > div > div:last-child button {
            background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%) !important;
            color: white !important;
            border: 2px solid #ef4444 !important;
            padding: 0.6rem 1.5rem !important;
            border-radius: 25px !important;
            cursor: pointer !important;
            font-weight: 600 !important;
            box-shadow: 0 4px 15px rgba(220, 38, 38, 0.4) !important;
            text-transform: uppercase !important;
            font-size: 0.85rem !important;
            letter-spacing: 0.5px !important;
            margin-top: 0.5rem !important;
          }
        }
      `}</style>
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
    alignItems: 'center',
    position: 'relative'
  },
  logo: {
    color: '#ffffff',
    fontSize: '1.5rem',
    fontWeight: '700',
    textDecoration: 'none',
    transition: 'color 0.3s ease',
    textShadow: '0 0 10px rgba(255, 255, 255, 0.3)',
    zIndex: 1001
  },
  hamburguesa: {
    display: 'none',
    flexDirection: 'column',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '0.5rem',
    zIndex: 1001,
    gap: '4px'
  },
  lineaHamb: {
    width: '25px',
    height: '3px',
    backgroundColor: '#ffffff',
    transition: 'all 0.3s ease',
    borderRadius: '3px'
  },
  lineaHamb1Activa: {
    transform: 'rotate(45deg) translate(5px, 5px)'
  },
  lineaHamb2Activa: {
    opacity: 0
  },
  lineaHamb3Activa: {
    transform: 'rotate(-45deg) translate(7px, -6px)'
  },
  menu: {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center',
    flexWrap: 'wrap'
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