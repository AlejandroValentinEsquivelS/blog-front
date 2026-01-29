import React, { useState, useContext, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

const PostMenu = ({ post, onDelete }) => {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [eliminando, setEliminando] = useState(false);
  const { user } = useContext(AuthContext);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  // MENU PARA ADMINISTRADORES
  const puedeEditar = user && user.role === 'admin';

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuAbierto(false);
      }
    };

    if (menuAbierto) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuAbierto]);

  const handleEditar = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/editar-post/${post.id}`);
    setMenuAbierto(false);
  };

  const handleEliminar = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (window.confirm('¿Estás seguro de que deseas eliminar este post?')) {
      setEliminando(true);
      try {
        await api.delete(`/posts/${post.id}`);
        setMenuAbierto(false);
        if (onDelete) {
          onDelete(post.id);
        }
        alert('Post eliminado exitosamente');
      } catch (error) {
        console.error('Error al eliminar post:', error);
        alert('Error al eliminar el post');
      } finally {
        setEliminando(false);
      }
    }
  };

  if (!puedeEditar) {
    return null;
  }

  return (
    <div style={styles.container} ref={menuRef}>
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setMenuAbierto(!menuAbierto);
        }}
        style={styles.botonMenu}
        aria-label="Opciones del post"
      >
        <span style={styles.puntos}>⋮</span>
      </button>

      {menuAbierto && (
        <div style={styles.dropdown}>
          <button
            onClick={handleEditar}
            style={styles.opcion}
            disabled={eliminando}
          >
            <span style={styles.icono}></span>
            <span>Editar</span>
          </button>
          <button
            onClick={handleEliminar}
            style={{ ...styles.opcion, ...styles.opcionEliminar }}
            disabled={eliminando}
          >
            <span style={styles.icono}></span>
            <span>{eliminando ? 'Eliminando...' : 'Eliminar'}</span>
          </button>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    zIndex: 10
  },

  botonMenu: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    border: '1px solid rgba(0, 0, 0, 0.1)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    backdropFilter: 'blur(10px)'
  },

  puntos: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#000000',
    lineHeight: 1
  },

  dropdown: {
    position: 'absolute',
    top: 'calc(100% + 0.5rem)',
    right: 0,
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
    overflow: 'hidden',
    minWidth: '160px',
    border: '1px solid rgba(0, 0, 0, 0.1)',
    animation: 'fadeIn 0.2s ease'
  },

  opcion: {
    width: '100%',
    padding: '0.8rem 1.2rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.8rem',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '500',
    color: '#2d3748',
    transition: 'background-color 0.2s ease',
    textAlign: 'left'
  },

  opcionEliminar: {
    color: '#dc2626',
    borderTop: '1px solid rgba(0, 0, 0, 0.08)'
  },

  icono: {
    fontSize: '1.1rem'
  }
};

//Animación
if (typeof window !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    button:hover {
      background-color: rgba(0, 0, 0, 0.05) !important;
    }
    
    .botonMenu:hover {
      background-color: rgba(0, 0, 0, 0.1) !important;
      transform: scale(1.05);
    }
  `;
  document.head.appendChild(style);
}

export default PostMenu;