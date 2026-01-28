import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const DetallePost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    obtenerPost();
  }, [id]);

  const obtenerPost = async () => {
    try {
      const response = await api.get(`/posts/${id}`);
      setPost(response.data);
      setCargando(false);
    } catch (error) {
      console.error('Error al obtener post:', error);
      setCargando(false);
    }
  };

  if (cargando) {
    return <div style={styles.contenedor}>Cargando...</div>;
  }

  if (!post) {
    return <div style={styles.contenedor}>Post no encontrado</div>;
  }

  return (
    <div style={styles.contenedor}>
      <button onClick={() => navigate(-1)} style={styles.botonVolver}>
        ← Volver
      </button>
      <article style={styles.articulo}>
        {post.image && (
          <img src={post.image} alt={post.title} style={styles.imagen} />
        )}
        <h1 style={styles.titulo}>{post.title}</h1>
        <div style={styles.meta}>
          <span>Por: {post.user?.name}</span>
          <span>Categoría: {post.category?.name}</span>
          <span>Fecha: {new Date(post.created_at).toLocaleDateString()}</span>
        </div>
        <div style={styles.contenido}>
          {post.content}
        </div>
      </article>
    </div>
  );
};

const styles = {
  contenedor: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '2rem'
  },
  botonVolver: {
    marginBottom: '1rem',
    padding: '0.5rem 1rem',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  articulo: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  imagen: {
    width: '100%',
    height: '400px',
    objectFit: 'cover',
    borderRadius: '8px',
    marginBottom: '1.5rem'
  },
  titulo: {
    fontSize: '2.5rem',
    marginBottom: '1rem'
  },
  meta: {
    display: 'flex',
    gap: '1rem',
    color: '#666',
    fontSize: '0.9rem',
    marginBottom: '1.5rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid #ddd'
  },
  contenido: {
    fontSize: '1.1rem',
    lineHeight: '1.8',
    color: '#333'
  }
};

export default DetallePost;