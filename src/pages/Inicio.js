import React, { useState, useEffect } from 'react';
import api from '../services/api';
import TarjetaPost from '../components/TarjetaPost';

const Inicio = () => {
  const [posts, setPosts] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    obtenerPosts();
  }, []);

  const obtenerPosts = async () => {
    try {
      const response = await api.get('/posts');
      setPosts(response.data);
      setCargando(false);
    } catch (error) {
      console.error('Error al obtener posts:', error);
      setCargando(false);
    }
  };

  if (cargando) {
    return (
      <div style={styles.cargandoContainer}>
        <div style={styles.spinner}></div>
        <p style={styles.cargandoTexto}>Cargando contenido...</p>
      </div>
    );
  }

  return (
    <div style={styles.contenedor}>
      <div style={styles.header}>
        <h1 style={styles.titulo}>Explora Nuestro Contenido</h1>
        <p style={styles.subtitulo}>Descubre artículos increíbles y mantente actualizado</p>
      </div>
      <div style={styles.grid}>
        {posts.map(post => (
          <TarjetaPost key={post.id} post={post} />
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
    minHeight: '100vh'
  },
  header: {
    textAlign: 'center',
    marginBottom: '4rem'
  },
  titulo: {
    marginBottom: '1rem',
    fontSize: '3rem',
    color: '#000000',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #000000 0%, #333333 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },
  subtitulo: {
    fontSize: '1.1rem',
    color: '#666666',
    fontWeight: '400'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '2rem'
  },
  cargandoContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    gap: '1.5rem'
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '4px solid #f3f3f3',
    borderTop: '4px solid #000000',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  },
  cargandoTexto: {
    fontSize: '1.1rem',
    color: '#666666',
    fontWeight: '500'
  }
};

const styleSheet = document.styleSheets[0];
const keyframes = `
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}`;
styleSheet.insertRule(keyframes, styleSheet.cssRules.length);

export default Inicio;