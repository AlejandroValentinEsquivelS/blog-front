import React from 'react';
import { Link } from 'react-router-dom';

const TarjetaPost = ({ post }) => {
  return (
    <div style={styles.tarjeta}>
      {post.image && (
        <img src={post.image} alt={post.title} style={styles.imagen} />
      )}
      <div style={styles.contenido}>
        <h3 style={styles.titulo}>{post.title}</h3>
        <p style={styles.categoria}>Categoría: {post.category?.name}</p>
        <p style={styles.autor}>Por: {post.user?.name}</p>
        <p style={styles.extracto}>
          {post.content.substring(0, 150)}...
        </p>
        <Link to={`/post/${post.id}`} style={styles.boton}>
          Leer más
        </Link>
      </div>
    </div>
  );
};

const styles = {
  tarjeta: {
    backgroundColor: 'white',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    border: '1px solid rgba(0, 0, 0, 0.05)'
  },
  imagen: {
    width: '100%',
    height: '220px',
    objectFit: 'cover',
    transition: 'transform 0.3s ease'
  },
  contenido: {
    padding: '1.5rem'
  },
  titulo: {
    margin: '0 0 0.8rem 0',
    fontSize: '1.4rem',
    color: '#1a202c',
    fontWeight: '600',
    lineHeight: '1.4'
  },
  categoria: {
    color: '#667eea',
    fontSize: '0.85rem',
    margin: '0.25rem 0',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  autor: {
    color: '#a0aec0',
    fontSize: '0.85rem',
    margin: '0.5rem 0'
  },
  extracto: {
    margin: '1rem 0',
    color: '#4a5568',
    lineHeight: '1.6',
    fontSize: '0.95rem'
  },
  boton: {
    display: 'inline-block',
    backgroundColor: '#667eea',
    color: 'white',
    padding: '0.7rem 1.5rem',
    textDecoration: 'none',
    borderRadius: '8px',
    fontWeight: '500',
    transition: 'all 0.3s ease',
    fontSize: '0.9rem',
    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
  }
};

export default TarjetaPost;