import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const Categorias = () => {
  const { user } = useContext(AuthContext);
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [menuAbierto, setMenuAbierto] = useState(null);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [esEdicion, setEsEdicion] = useState(false);
  const [categoriaActual, setCategoriaActual] = useState({ id: null, name: '', description: '' });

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

  const esAdmin = user && user.role === 'admin';

  const abrirModalCrear = () => {
    setEsEdicion(false);
    setCategoriaActual({ name: '', description: '' });
    setModalAbierto(true);
  };

  const abrirModalEditar = (cat) => {
    setEsEdicion(true);
    setCategoriaActual(cat);
    setModalAbierto(true);
    setMenuAbierto(null);
  };

  const cerrarModal = () => setModalAbierto(false);

  const guardarCategoria = async (e) => {
    e.preventDefault();
    try {
      if (esEdicion) {
        await api.put(`/categories/${categoriaActual.id}`, {
          name: categoriaActual.name,
          description: categoriaActual.description,
        });
      } else {
        const res = await api.post('/categories', {
          name: categoriaActual.name,
          description: categoriaActual.description,
        });
        setCategorias([...categorias, res.data]);
      }
      cerrarModal();
      obtenerCategorias();
    } catch (err) {
      console.error('Error al guardar categoría:', err);
      alert('No se pudo guardar la categoría');
    }
  };

  const eliminarCategoria = async (id) => {
    if (!window.confirm('¿Realmente quieres eliminar esta categoría?')) return;
    try {
      await api.delete(`/categories/${id}`);
      setCategorias(categorias.filter(c => c.id !== id));
      setMenuAbierto(null);
    } catch (err) {
      console.error('Error al eliminar:', err);
      alert('No se pudo eliminar la categoría');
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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={styles.titulo}>Categorías</h1>
            <p style={styles.subtitulo}>Explora nuestro contenido organizado por temas</p>
          </div>

          {esAdmin && (
            <button style={styles.btnNueva} onClick={abrirModalCrear}>
              + Nueva Categoría
            </button>
          )}
        </div>
      </div>

      <div style={styles.grid}>
        {categorias.map((categoria) => (
          <div key={categoria.id} style={styles.cardWrapper}>
            <Link to={`/categorias/${categoria.id}`} style={styles.cardLink}>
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
                  <div style={styles.arrowIcon}>→</div>
                </div>
              </div>
            </Link>

            {esAdmin && (
              <div style={styles.menuContainer}>
                <button
                  style={styles.btnMenu}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setMenuAbierto(menuAbierto === categoria.id ? null : categoria.id);
                  }}
                >
                  ⋮
                </button>

                {menuAbierto === categoria.id && (
                  <div style={styles.menuDropdown}>
                    <button
                      style={styles.menuItem}
                      onClick={() => abrirModalEditar(categoria)}
                    >
                      Editar
                    </button>
                    <button
                      style={{ ...styles.menuItem, color: '#e53e3e' }}
                      onClick={() => eliminarCategoria(categoria.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalAbierto && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h2>{esEdicion ? 'Editar Categoría' : 'Nueva Categoría'}</h2>
            <br />
            <form onSubmit={guardarCategoria}>
              <div style={styles.formGroup}>
                <label>Nombre</label>
                <input
                  type="text"
                  value={categoriaActual.name}
                  onChange={(e) => setCategoriaActual({ ...categoriaActual, name: e.target.value })}
                  required
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label>Descripción</label>
                <textarea
                  value={categoriaActual.description}
                  onChange={(e) => setCategoriaActual({ ...categoriaActual, description: e.target.value })}
                  style={styles.textarea}
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="submit" style={styles.btnGuardar}>Guardar</button>
                <button type="button" onClick={cerrarModal} style={styles.btnCancelar}>Cancelar</button>
              </div>
            </form>
          </div>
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
  },

  btnNueva: {
    background: 'linear-gradient(135deg, #010102 0%, #0b0a0c 100%)',
    color: 'white',
    border: 'none',
    padding: '0.8rem 1.5rem',
    borderRadius: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
    transition: 'all 0.3s ease',
  },

  cardWrapper: {
    position: 'relative',
    width: '100%',
    maxWidth: '350px',
  },

  menuContainer: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    zIndex: 10,
  },

  btnMenu: {
    background: 'rgba(0,0,0,0.05)',
    border: 'none',
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    fontSize: '1.6rem',
    color: '#555',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
  },

  menuDropdown: {
    position: 'absolute',
    top: '45px',
    right: '0',
    background: 'white',
    borderRadius: '8px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
    minWidth: '140px',
    overflow: 'hidden',
    zIndex: 20,
  },

  menuItem: {
    display: 'block',
    width: '100%',
    padding: '0.75rem 1.2rem',
    border: 'none',
    background: 'none',
    textAlign: 'left',
    cursor: 'pointer',
    fontSize: '0.95rem',
    color: '#333',
    borderBottom: '1px solid #eee',
    transition: 'background 0.2s',
  },

  modalOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },

  modal: {
    background: 'white',
    padding: '2rem',
    borderRadius: '16px',
    width: '90%',
    maxWidth: '500px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
  },

  formGroup: {
    marginBottom: '1.2rem',
  },

  input: {
    width: '100%',
    padding: '0.9rem',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '1rem',
  },

  textarea: {
    width: '100%',
    padding: '0.9rem',
    border: '1px solid #ddd',
    borderRadius: '8px',
    minHeight: '100px',
    fontSize: '1rem',
  },

  btnGuardar: {
    background: '#02040b',
    color: 'white',
    border: 'none',
    padding: '0.9rem 1.8rem',
    borderRadius: '10px',
    cursor: 'pointer',
    flex: 1,
    fontWeight: '600',
  },

  btnCancelar: {
    background: '#f1f1f1',
    color: '#333',
    border: 'none',
    padding: '0.9rem 1.8rem',
    borderRadius: '10px',
    cursor: 'pointer',
    flex: 1,
  },
};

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
    
    .btnMenu:hover {
      background: rgba(0,0,0,0.1);
    }
    
    .menuItem:hover {
      background: rgba(0,0,0,0.05);
    }
  `;
  document.head.appendChild(style);
}
export default Categorias;