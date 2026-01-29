import React from 'react';
import { Link } from 'react-router-dom';

const TarjetaPost = ({ post }) => {
  return (
    <div style={styles.tarjeta}>
      {post.image && (
        <div style={styles.imagenContainer}>
          <img src={post.image} alt={post.title} style={styles.imagen} />
          <div style={styles.overlay}></div>
        </div>
      )}
      <div style={styles.contenido}>
        <span style={styles.categoria}>{post.category?.name}</span>
        <h3 style={styles.titulo}>{post.title}</h3>
        <p style={styles.autor}> {post.user?.name}</p>
        <p style={styles.extracto}>
          {post.content.substring(0, 150)}...
        </p>
        <Link to={`/post/${post.id}`} style={styles.boton}>
          <span style={styles.botonTexto}>Continuar leyendo</span>
          <span style={styles.flecha}>→</span>
        </Link>
      </div>
    </div>
  );
};

const styles = {
  tarjeta: {
    backgroundColor: 'white',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.4s ease',
    cursor: 'pointer',
    border: '1px solid rgba(0, 0, 0, 0.08)',
    ':hover': {
      transform: 'translateY(-10px)',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)'
    }
  },
  imagenContainer: {
    position: 'relative',
    overflow: 'hidden',
    height: '220px'
  },
  imagen: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.4s ease'
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.3) 100%)',
    opacity: 0,
    transition: 'opacity 0.4s ease'
  },
  contenido: {
    padding: '2rem'
  },
  categoria: {
    display: 'inline-block',
    backgroundColor: '#000000',
    color: 'white',
    fontSize: '0.75rem',
    padding: '0.4rem 1rem',
    borderRadius: '20px',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginBottom: '1rem'
  },
  titulo: {
    margin: '1rem 0 0.8rem 0',
    fontSize: '1.5rem',
    color: '#1a202c',
    fontWeight: '700',
    lineHeight: '1.3'
  },
  autor: {
    color: '#718096',
    fontSize: '0.9rem',
    margin: '0.5rem 0',
    fontWeight: '500'
  },
  extracto: {
    margin: '1.2rem 0 1.5rem 0',
    color: '#4a5568',
    lineHeight: '1.7',
    fontSize: '0.95rem'
  },
  boton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    backgroundColor: 'transparent',
    color: '#000000',
    padding: '0.8rem 0',
    textDecoration: 'none',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    fontSize: '0.95rem',
    borderBottom: '2px solid #000000',
    position: 'relative'
  },
  botonTexto: {
    transition: 'transform 0.3s ease'
  },
  flecha: {
    fontSize: '1.2rem',
    transition: 'transform 0.3s ease',
    fontWeight: 'bold'
  }
};

export default TarjetaPost;