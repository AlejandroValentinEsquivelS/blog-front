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
    return <div style={styles.contenedor}>Cargando...</div>;
  }

  return (
    <div style={styles.contenedor}>
      <h1 style={styles.titulo}>Últimos Posts</h1>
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
    padding: '3rem 2rem'
  },
  titulo: {
    marginBottom: '3rem',
    fontSize: '3rem',
    color: 'black',
    fontWeight: '700',
    textAlign: 'center',
    textShadow: '0 2px 10px rgba(0, 0, 0, 0.2)'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '2rem'
  }
};

export default Inicio;