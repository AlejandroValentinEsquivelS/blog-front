import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { format } from 'date-fns';
import PostMenu from '../components/PostMenu';

const CategoriaDetalle = () => {
  const { id } = useParams();
  const [categoria, setCategoria] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    obtenerCategoria();
  }, [id]);

  const obtenerCategoria = async () => {
    try {
      const response = await api.get(`/categories/${id}`);
      setCategoria(response.data);
    } catch (err) {
      console.error('Error al cargar categoría:', err);
      setError('No se pudo cargar la categoría. Intenta más tarde.');
    } finally {
      setCargando(false);
    }
  };

  const handleDeletePost = (postId) => {
    setCategoria(prev => ({
      ...prev,
      posts: prev.posts.filter(post => post.id !== postId)
    }));
  };

  if (cargando) {
    return (
      <div style={styles.contenedor}>
        <div style={styles.cargandoContainer}>
          <div style={styles.spinner}></div>
          <p style={styles.cargandoTexto}>Cargando categoría...</p>
        </div>
      </div>
    );
  }

  if (error || !categoria) {
    return (
      <div style={styles.contenedor}>
        <div style={styles.errorContainer}>
          <h2 style={styles.errorTitulo}>Oops!</h2>
          <p style={styles.errorTexto}>{error || 'Categoría no encontrada'}</p>
          <Link to="/categorias" style={styles.botonError}>
            ← Volver a categorías
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.contenedor}>
      <Link to="/categorias" style={styles.volver}>
        <span style={styles.volverFlecha}>←</span>
        <span>Volver a categorías</span>
      </Link>

      <header style={styles.header}>
        <div style={styles.categoryBadge}>{categoria.name}</div>
        <h1 style={styles.titulo}>
          Publicaciones en {categoria.name}
        </h1>
       
        <div style={styles.info}>
          <span style={styles.infoNumber}>{categoria.posts?.length || 0}</span>
          <span style={styles.infoLabel}>
            {categoria.posts?.length === 1 ? 'publicación' : 'publicaciones'}
          </span>
        </div>
      </header>

      {categoria.posts?.length === 0 ? (
        <div style={styles.vacio}>
          <div style={styles.vacioIcono}>📝</div>
          <p style={styles.vacioTexto}>Aún no hay publicaciones en esta categoría.</p>
          <p style={styles.vacioSubtexto}>¡Sé el primero en crear contenido aquí!</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {categoria.posts.map(post => (
            <Link 
              to={`/post/${post.id}`} 
              key={post.id}
              style={styles.cardLink}
            >
              <article style={styles.tarjeta}>
                <PostMenu post={post} onDelete={handleDeletePost} />
                
                {post.image && (
                  <div style={styles.imagenContainer}>
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      style={styles.imagen}
                    />
                    <div style={styles.overlay}></div>
                  </div>
                )}
                <div style={styles.contenido}>
                  <h3 style={styles.postTitulo}>{post.title}</h3>
                  <p style={styles.postExtracto}>
                    {post.content.substring(0, 150)}...
                  </p>
                  <div style={styles.meta}>
                    <div style={styles.metaAutor}>
                      <span>Por: {post.user?.name || 'Usuario'}</span>
                    </div>
                    <span style={styles.metaFecha}>
                      {format(new Date(post.created_at), 'dd MMM yyyy')}
                    </span>
                  </div>
                  <div style={styles.leerMas}>
                    <span style={styles.leerMasTexto}>Continuar leyendo</span>
                    <span style={styles.leerMasFlecha}>→</span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      )}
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
  
  volver: { 
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '2rem',
    color: '#000000',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '0.95rem',
    transition: 'all 0.3s ease',
    padding: '0.5rem 0'
  },
  
  volverFlecha: {
    fontSize: '1.2rem',
    transition: 'transform 0.3s ease'
  },
  
  header: { 
    marginBottom: '4rem', 
    textAlign: 'center' 
  },
  
  categoryBadge: {
    display: 'inline-block',
    backgroundColor: '#000000',
    color: 'white',
    fontSize: '0.85rem',
    padding: '0.5rem 1.5rem',
    borderRadius: '25px',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
    marginBottom: '1.5rem'
  },
  
  titulo: { 
    fontSize: '2.8rem', 
    fontWeight: '700', 
    marginBottom: '1rem',
    color: '#000000',
    lineHeight: '1.2'
  },
  
  info: { 
    fontSize: '1.1rem', 
    color: '#444',
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'center',
    gap: '0.5rem'
  },
  
  infoNumber: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#000000'
  },
  
  infoLabel: {
    fontSize: '1rem',
    color: '#666666',
    fontWeight: '500'
  },
  
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '2rem',
  },
  
  cardLink: { 
    textDecoration: 'none', 
    color: 'inherit',
    display: 'block'
  },
  
  tarjeta: {
    background: 'white',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.4s ease',
    border: '1px solid rgba(0, 0, 0, 0.08)',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative'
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
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    flex: 1
  },
  
  postTitulo: { 
    fontSize: '1.5rem', 
    fontWeight: '700',
    color: '#1a202c',
    marginBottom: '1rem',
    lineHeight: '1.3'
  },
  
  postExtracto: { 
    color: '#4a5568', 
    lineHeight: '1.7',
    fontSize: '0.95rem',
    marginBottom: '1.5rem',
    flex: 1
  },
  
  meta: { 
    display: 'flex', 
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: '1.2rem',
    borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
    marginBottom: '1rem'
  },
  
  metaAutor: {
    fontSize: '0.9rem',
    color: '#718096',
    fontWeight: '500'
  },
  
  metaFecha: {
    fontSize: '0.85rem',
    color: '#a0aec0',
    fontWeight: '500'
  },
  
  leerMas: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: '#000000',
    fontWeight: '600',
    fontSize: '0.95rem',
    borderBottom: '2px solid #000000',
    paddingBottom: '0.3rem',
    alignSelf: 'flex-start',
    transition: 'all 0.3s ease'
  },
  
  leerMasTexto: {
    transition: 'transform 0.3s ease'
  },
  
  leerMasFlecha: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    transition: 'transform 0.3s ease'
  },
  
  vacio: { 
    textAlign: 'center', 
    padding: '6rem 2rem',
    backgroundColor: '#f9fafb',
    borderRadius: '20px',
    margin: '2rem 0'
  },
  
  vacioIcono: {
    fontSize: '4rem',
    marginBottom: '1rem'
  },
  
  vacioTexto: {
    fontSize: '1.3rem',
    color: '#4a5568',
    fontWeight: '600',
    marginBottom: '0.5rem'
  },
  
  vacioSubtexto: {
    fontSize: '1rem',
    color: '#718096'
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
    fontSize: '3rem',
    marginBottom: '1rem',
    color: '#1a202c'
  },
  
  errorTexto: {
    fontSize: '1.2rem',
    color: '#718096',
    marginBottom: '2rem'
  },
  
  botonError: {
    display: 'inline-block',
    padding: '0.8rem 2rem',
    backgroundColor: '#000000',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '25px',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
  }
};

// animaciones
if (typeof window !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    
    a:hover .tarjeta {
      transform: translateY(-8px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
    }
    
    a:hover .imagen {
      transform: scale(1.05);
    }
    
    a:hover .overlay {
      opacity: 1;
    }
    
    a:hover .leerMasFlecha {
      transform: translateX(5px);
    }
    
    a:hover .volverFlecha {
      transform: translateX(-5px);
    }
  `;
  document.head.appendChild(style);
}

export default CategoriaDetalle;