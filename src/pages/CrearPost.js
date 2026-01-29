import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

const CrearPost = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category_id: '',
    image: ''
  });
  
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
    obtenerCategorias();
  }, [user, navigate]);

  const obtenerCategorias = async () => {
    try {
      const response = await api.get('/categories');
      setCategorias(response.data);
      setCargando(false);
    } catch (error) {
      console.error('Error al obtener categorías:', error);
      setError('Error al cargar las categorías');
      setCargando(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setError('');

    // Validaciones
    if (!formData.title.trim()) {
      setError('El título es requerido');
      setEnviando(false);
      return;
    }

    if (!formData.content.trim()) {
      setError('El contenido es requerido');
      setEnviando(false);
      return;
    }

    if (!formData.category_id) {
      setError('Debes seleccionar una categoría');
      setEnviando(false);
      return;
    }

    try {
      await api.post('/posts', {
        user_id: user.id,
        category_id: formData.category_id,
        title: formData.title,
        content: formData.content,
        image: formData.image
      });
      alert('Post creado exitosamente');
      navigate('/');
    } catch (error) {
      console.error('Error al crear post:', error);
      setError(error.response?.data?.message || 'Error al crear el post');
      setEnviando(false);
    }
  };

  if (cargando) {
    return (
      <div style={styles.contenedor}>
        <div style={styles.cargandoContainer}>
          <div style={styles.spinner}></div>
          <p style={styles.cargandoTexto}>Cargando formulario...</p>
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

      <div style={styles.formContainer}>
        <div style={styles.header}>
          <h1 style={styles.titulo}>Crear Nuevo Post</h1>
          <p style={styles.subtitulo}>Comparte tu contenido con el mundo</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.formulario}>
          {error && (
            <div style={styles.errorBanner}>
              <span style={styles.errorIcono}>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Título del Post
              <span style={styles.required}>*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Escribe un título llamativo..."
              style={styles.input}
              disabled={enviando}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Categoría
              <span style={styles.required}>*</span>
            </label>
            <select
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
              style={styles.select}
              disabled={enviando}
            >
              <option value="">Selecciona una categoría</option>
              {categorias.map(categoria => (
                <option key={categoria.id} value={categoria.id}>
                  {categoria.name}
                </option>
              ))}
            </select>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>
              URL de la Imagen
              <span style={styles.optional}>(Opcional)</span>
            </label>
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://ejemplo.com/imagen.jpg"
              style={styles.input}
              disabled={enviando}
            />
            {formData.image && (
              <div style={styles.previewContainer}>
                <p style={styles.previewLabel}>Vista previa:</p>
                <img 
                  src={formData.image} 
                  alt="Preview" 
                  style={styles.imagePreview}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            )}
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Contenido
              <span style={styles.required}>*</span>
            </label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Escribe el contenido de tu post..."
              style={styles.textarea}
              rows="12"
              disabled={enviando}
            />
            <div style={styles.contador}>
              {formData.content.length} caracteres
            </div>
          </div>

          <div style={styles.buttonGroup}>
            <button
              type="button"
              onClick={() => navigate(-1)}
              style={styles.botonCancelar}
              disabled={enviando}
            >
              Cancelar
            </button>
            <button
              type="submit"
              style={styles.botonEnviar}
              disabled={enviando}
            >
              {enviando ? (
                <>
                  <span style={styles.spinnerSmall}></span>
                  <span>Publicando...</span>
                </>
              ) : (
                'Publicar Post'
              )}
            </button>
          </div>
        </form>
      </div>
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
    transition: 'all 0.3s ease'
  },

  volverFlecha: {
    fontSize: '1.2rem',
    transition: 'transform 0.3s ease',
    fontWeight: 'bold'
  },

  formContainer: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '3rem',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(0, 0, 0, 0.05)'
  },

  header: {
    marginBottom: '3rem',
    textAlign: 'center'
  },

  titulo: {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#1a202c',
    marginBottom: '0.5rem'
  },

  subtitulo: {
    fontSize: '1.1rem',
    color: '#718096',
    fontWeight: '400'
  },

  formulario: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem'
  },

  errorBanner: {
    backgroundColor: '#fee',
    border: '1px solid #fcc',
    borderRadius: '12px',
    padding: '1rem 1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.8rem',
    color: '#c00',
    fontSize: '0.95rem',
    fontWeight: '500'
  },

  errorIcono: {
    fontSize: '1.3rem'
  },

  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem'
  },

  label: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: '#2d3748',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },

  required: {
    color: '#dc2626',
    fontSize: '1.1rem'
  },

  optional: {
    color: '#718096',
    fontSize: '0.85rem',
    fontWeight: '400',
    fontStyle: 'italic'
  },

  input: {
    padding: '0.9rem 1.2rem',
    fontSize: '1rem',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    transition: 'all 0.3s ease',
    fontFamily: 'inherit',
    outline: 'none'
  },

  select: {
    padding: '0.9rem 1.2rem',
    fontSize: '1rem',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    transition: 'all 0.3s ease',
    fontFamily: 'inherit',
    outline: 'none',
    cursor: 'pointer',
    backgroundColor: 'white'
  },

  textarea: {
    padding: '1rem 1.2rem',
    fontSize: '1rem',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    transition: 'all 0.3s ease',
    fontFamily: 'inherit',
    outline: 'none',
    resize: 'vertical',
    lineHeight: '1.6'
  },

  previewContainer: {
    marginTop: '1rem'
  },

  previewLabel: {
    fontSize: '0.9rem',
    color: '#718096',
    marginBottom: '0.5rem'
  },

  imagePreview: {
    width: '100%',
    maxHeight: '300px',
    objectFit: 'cover',
    borderRadius: '12px',
    border: '2px solid #e2e8f0'
  },

  contador: {
    textAlign: 'right',
    fontSize: '0.85rem',
    color: '#a0aec0',
    marginTop: '-0.5rem'
  },

  buttonGroup: {
    display: 'flex',
    gap: '1rem',
    marginTop: '1rem',
    justifyContent: 'flex-end'
  },

  botonCancelar: {
    padding: '0.9rem 2rem',
    fontSize: '1rem',
    fontWeight: '600',
    border: '2px solid #e2e8f0',
    borderRadius: '25px',
    backgroundColor: 'white',
    color: '#4a5568',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },

  botonEnviar: {
    padding: '0.9rem 2.5rem',
    fontSize: '1rem',
    fontWeight: '600',
    border: 'none',
    borderRadius: '25px',
    backgroundColor: '#000000',
    color: 'white',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.8rem'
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

  spinnerSmall: {
    width: '18px',
    height: '18px',
    border: '3px solid rgba(255, 255, 255, 0.3)',
    borderTop: '3px solid white',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  },

  cargandoTexto: {
    fontSize: '1.1rem',
    color: '#666666',
    fontWeight: '500'
  }
};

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
    
    input:focus, select:focus, textarea:focus {
      border-color: #000000 !important;
      box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.1) !important;
    }
    
    input:disabled, select:disabled, textarea:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    
    button:hover:not(:disabled) {
      transform: translateY(-2px);
    }
    
    button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  `;
  document.head.appendChild(style);
}

export default CrearPost;