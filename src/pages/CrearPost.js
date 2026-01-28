import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

const CrearPost = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [titulo, setTitulo] = useState('');
  const [contenido, setContenido] = useState('');
  const [imagen, setImagen] = useState('');
  const [categoriaId, setCategoriaId] = useState('');
  const [categorias, setCategorias] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
    }
    obtenerCategorias();
  }, [user, navigate]);

  const obtenerCategorias = async () => {
    try {
      const response = await api.get('/categories');
      setCategorias(response.data);
    } catch (error) {
      console.error('Error al obtener categorías:', error);
    }
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/posts', {
        user_id: user.id,
        category_id: categoriaId,
        title: titulo,
        content: contenido,
        image: imagen
      });
      navigate('/');
    } catch (error) {
      setError('Error al crear el post');
    }
  };

  return (
    <div style={styles.contenedor}>
      <div style={styles.formulario}>
        <h2 style={styles.titulo}>Crear Nuevo Post</h2>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={manejarSubmit}>
          <div style={styles.campo}>
            <label style={styles.label}>Título:</label>
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
              style={styles.input}
            />
          </div>
          <div style={styles.campo}>
            <label style={styles.label}>Categoría:</label>
            <select
              value={categoriaId}
              onChange={(e) => setCategoriaId(e.target.value)}
              required
              style={styles.input}
            >
              <option value="">Selecciona una categoría</option>
              {categorias.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
          <div style={styles.campo}>
            <label style={styles.label}>Imagen URL:</label>
            <input
              type="text"
              value={imagen}
              onChange={(e) => setImagen(e.target.value)}
              placeholder="https://ejemplo.com/imagen.jpg"
              style={styles.input}
            />
          </div>
          <div style={styles.campo}>
            <label style={styles.label}>Contenido:</label>
            <textarea
              value={contenido}
              onChange={(e) => setContenido(e.target.value)}
              required
              rows="10"
              style={styles.textarea}
            />
          </div>
          <button type="submit" style={styles.boton}>
            Publicar Post
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  contenedor: {
    maxWidth: '450px',
    margin: '0 auto',
    padding: '3rem 2rem'
  },
  formulario: {
    backgroundColor: 'white',
    padding: '3rem',
    borderRadius: '20px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
    border: '1px solid rgba(0, 0, 0, 0.05)'
  },
  titulo: {
    marginBottom: '2rem',
    textAlign: 'center',
    fontSize: '2rem',
    color: '#1a202c',
    fontWeight: '700'
  },
  campo: {
    marginBottom: '1.5rem'
  },
  label: {
    display: 'block',
    marginBottom: '0.7rem',
    fontWeight: '600',
    color: '#2d3748',
    fontSize: '0.9rem'
  },
  input: {
    width: '100%',
    padding: '0.9rem 1rem',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
    backgroundColor: '#f7fafc'
  },
  boton: {
    width: '100%',
    padding: '1rem',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
    marginTop: '1rem'
  },
  error: {
    color: '#e53e3e',
    marginBottom: '1rem',
    textAlign: 'center',
    padding: '0.8rem',
    backgroundColor: '#fff5f5',
    borderRadius: '8px',
    fontSize: '0.9rem'
  }
};

export default CrearPost;