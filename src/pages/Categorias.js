import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Categorias = () => {
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    obtenerCategorias();
  }, []);

  const obtenerCategorias = async () => {
    try {
      const response = await api.get('/categories');
      setCategorias(response.data);
      setCargando(false);
    } catch (error) {
      console.error('Error al obtener categorías:', error);
      setCargando(false);
    }
  };

  if (cargando) {
    return (
      <div style={styles.contenedor}>
        <div style={styles.loadingContainer}>
          <div style={styles.loader}></div>
          <p style={styles.loadingText}>Cargando categorías...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.contenedor}>
      <div style={styles.header}>
        <h1 style={styles.titulo}>Categorías</h1>
        <p style={styles.subtitulo}>
          Explora nuestro contenido organizado por temas
        </p>
      </div>
      
      <div style={styles.grid}>
        {categorias.map(categoria => (
          <Link 
            to={`/categorias/${categoria.id}`} 
            key={categoria.id}
            style={styles.cardLink}
          >
            <div style={styles.tarjeta}>
              <div style={styles.cardHeader}>
                <div style={styles.categoryIndicator}></div>
                <h3 style={styles.categoryName}>{categoria.name}</h3>
              </div>
              
              <p style={styles.description}>
                {categoria.description || 'Sin descripción disponible'}
              </p>
              
              <div style={styles.cardFooter}>
                <div style={styles.postsCount}>
                  <span style={styles.countNumber}>{categoria.posts?.length || 0}</span>
                  <span style={styles.countLabel}>
                    {categoria.posts?.length === 1 ? 'publicación' : 'publicaciones'}
                  </span>
                </div>
                <div style={styles.arrowIcon}>
                  →
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

const styles = {
  contenedor: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '3rem 2rem',
    minHeight: '100vh',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
  },
  
  header: {
    marginBottom: '3rem',
    textAlign: 'center'
  },
  
  titulo: {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: '0.5rem',
    letterSpacing: '-0.5px'
  },
  
  subtitulo: {
    fontSize: '1.1rem',
    color: '#666',
    fontWeight: '400',
    maxWidth: '600px',
    margin: '0 auto',
    lineHeight: '1.6'
  },
  
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '2rem',
    justifyItems: 'center'
  },
  
  cardLink: {
    textDecoration: 'none',
    width: '100%',
    maxWidth: '350px',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    ':hover': {
      transform: 'translateY(-4px)'
    }
  },
  
  tarjeta: {
    backgroundColor: '#ffffff',
    padding: '2rem',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.3s ease',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    border: '1px solid rgba(0, 0, 0, 0.05)',
    position: 'relative',
    overflow: 'hidden',
    ':hover': {
      boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)',
      borderColor: 'rgba(102, 126, 234, 0.2)'
    }
  },
  
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '1.5rem',
    position: 'relative'
  },
  
  categoryIndicator: {
    width: '4px',
    height: '24px',
    backgroundColor: '#667eea',
    borderRadius: '2px',
    marginRight: '1rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  
  categoryName: {
    fontSize: '1.4rem',
    fontWeight: '600',
    color: '#1a1a1a',
    margin: 0,
    lineHeight: '1.3'
  },
  
  description: {
    color: '#555',
    fontSize: '0.95rem',
    lineHeight: '1.6',
    flex: 1,
    marginBottom: '1.5rem'
  },
  
  cardFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '1.5rem',
    borderTop: '1px solid rgba(0, 0, 0, 0.08)',
    marginTop: 'auto'
  },
  
  postsCount: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '0.5rem'
  },
  
  countNumber: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#667eea',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  
  countLabel: {
    fontSize: '0.9rem',
    color: '#666',
    fontWeight: '500'
  },
  
  arrowIcon: {
    width: '36px',
    height: '36px',
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#667eea',
    fontSize: '1.2rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    ':hover': {
      backgroundColor: 'rgba(102, 126, 234, 0.2)',
      transform: 'translateX(4px)'
    }
  },
  
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '400px'
  },
  
  loader: {
    width: '50px',
    height: '50px',
    border: '3px solid rgba(102, 126, 234, 0.1)',
    borderTop: '3px solid #667eea',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    marginBottom: '1.5rem'
  },
  
  loadingText: {
    color: '#666',
    fontSize: '1rem',
    fontWeight: '500'
  }
};

// Añadir animación de carga
if (typeof window !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    
    a:hover .tarjeta {
      transform: translateY(-4px);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
    }
    
    a:hover .arrowIcon {
      background-color: rgba(102, 126, 234, 0.2);
      transform: translateX(4px);
    }
  `;
  document.head.appendChild(style);
}

export default Categorias;