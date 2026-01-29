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
    return (
      <div style={styles.contenedor}>
        <div style={styles.cargandoContainer}>
          <div style={styles.spinner}></div>
          <p style={styles.cargandoTexto}>Cargando artículo...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div style={styles.contenedor}>
        <div style={styles.errorContainer}>
          <h2 style={styles.errorTitulo}>Post no encontrado</h2>
          <p style={styles.errorTexto}>El artículo que buscas no está disponible</p>
          <button onClick={() => navigate(-1)} style={styles.botonError}>
            Volver atrás
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.contenedor}>
      <button onClick={() => navigate(-1)} style={styles.botonVolver}>
        <span style={styles.volverFlecha}>←</span>
        <span>Volver</span>
      </button>
      
      <article style={styles.articulo}>
        {post.image && (
          <div style={styles.imagenContainer}>
            <img src={post.image} alt={post.title} style={styles.imagen} />
          </div>
        )}
        
        <div style={styles.contenidoArticulo}>
          <div style={styles.categoriaTag}>
            {post.category?.name}
          </div>
          
          <h1 style={styles.titulo}>{post.title}</h1>
          
          <div style={styles.meta}>
            <div style={styles.metaItem}>
              <span style={styles.metaLabel}>Escrito por: </span>
              <span style={styles.metaValue}>{post.user?.name}</span>
            </div>
            <div style={styles.metaItem}>
              <span style={styles.metaLabel}>Fecha de Publicación: </span>
              <span style={styles.metaValue}>
                {new Date(post.created_at).toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>
          </div>
          
          <div style={styles.contenido}>
            {post.content}
          </div>
        </div>
      </article>
    </div>
  );
};

const styles = {
  contenedor: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '3rem 2rem',
    minHeight: '100vh'
  },
  
  botonVolver: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '2rem',
    padding: '0',
    backgroundColor: 'transparent',
    color: '#000000',
    border: 'none',
    cursor: 'pointer',
    fontSize: '0.95rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    borderBottom: '2px solid transparent'
  },
  
  volverFlecha: {
    fontSize: '1.2rem',
    transition: 'transform 0.3s ease',
    fontWeight: 'bold'
  },
  
  articulo: {
    backgroundColor: 'white',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(0, 0, 0, 0.05)'
  },
  
  imagenContainer: {
    width: '100%',
    height: '450px',
    overflow: 'hidden',
    position: 'relative'
  },
  
  imagen: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  
  contenidoArticulo: {
    padding: '3rem 3rem 4rem'
  },
  
  categoriaTag: {
    display: 'inline-block',
    backgroundColor: '#000000',
    color: 'white',
    fontSize: '0.75rem',
    padding: '0.5rem 1.2rem',
    borderRadius: '20px',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginBottom: '1.5rem'
  },
  
  titulo: {
    fontSize: '2.8rem',
    fontWeight: '700',
    marginBottom: '1.5rem',
    color: '#1a202c',
    lineHeight: '1.2'
  },
  
  meta: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem',
    paddingBottom: '2rem',
    marginBottom: '2rem',
    borderBottom: '2px solid rgba(0, 0, 0, 0.08)'
  },
  
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '0.95rem'
  },
  
  metaLabel: {
    fontWeight: '600',
    color: '#1a202c',
    marginRight: '0.3rem'
  },
  
  metaValue: {
    color: '#718096',
    fontWeight: '500'
  },
  
  contenido: {
    fontSize: '1.15rem',
    lineHeight: '1.8',
    color: '#2d3748',
    fontFamily: 'Georgia, serif'
  },
  
  cargandoContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '60vh',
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
  },
  
  errorContainer: {
    textAlign: 'center',
    padding: '4rem 2rem',
    minHeight: '60vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  },
  
  errorTitulo: {
    fontSize: '2.5rem',
    marginBottom: '1rem',
    color: '#1a202c'
  },
  
  errorTexto: {
    fontSize: '1.1rem',
    color: '#718096',
    marginBottom: '2rem'
  },
  
  botonError: {
    padding: '0.8rem 2rem',
    backgroundColor: '#000000',
    color: 'white',
    border: 'none',
    borderRadius: '25px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
    fontSize: '0.95rem'
  }
};

//Animaciones
if (typeof window !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    
    button:hover .volverFlecha {
      transform: translateX(-5px);
    }
  `;
  document.head.appendChild(style);
}

export default DetallePost;