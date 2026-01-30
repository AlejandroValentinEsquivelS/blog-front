import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Registro = () => {
  const { user } = useContext(AuthContext);
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rol, setRol] = useState('user');
  const [error, setError] = useState('');
  const [exito, setExito] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const esAdminLogueado = user && user.role === 'admin';
  const opcionesRol = esAdminLogueado 
    ? [
        { value: 'user', label: 'Usuario' },
        { value: 'admin', label: 'Administrador' }
      ]
    : [
        { value: 'user', label: 'Usuario' }
      ];

  const resetFormulario = () => {
    setNombre('');
    setEmail('');
    setPassword('');
    setRol('user');
    setError('');
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();
    try {
      const rolFinal = esAdminLogueado ? rol : 'user';

      await register(nombre, email, password, rolFinal);
      
      setExito('Usuario registrado correctamente');
      resetFormulario();  
      if (!user) {
        setTimeout(() => navigate('/login'), 2000);
      }

    } catch (error) {
      setError('Error al registrar usuario');
    }
  };

  return (
    <div style={styles.contenedor}>
      <div style={styles.formulario}>
        <h2 style={styles.titulo}>Registro</h2>
        {error && <p style={styles.error}>{error}</p>}
        {exito && <p style={styles.exito}>{exito}</p>}

        <form onSubmit={manejarSubmit}>
          <div style={styles.campo}>
            <label style={styles.label}>Nombre:</label>
            <input 
              type="text" 
              value={nombre} 
              onChange={e => setNombre(e.target.value)} 
              required 
              style={styles.input} 
            />
          </div>

          <div style={styles.campo}>
            <label style={styles.label}>Email:</label>
            <input 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
              style={styles.input} 
            />
          </div>

          <div style={styles.campo}>
            <label style={styles.label}>Contraseña:</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
              style={styles.input} 
            />
          </div>

          <div style={styles.campo}>
            <label style={styles.label}>Rol:</label>
            <select 
              value={rol} 
              onChange={e => setRol(e.target.value)} 
              style={styles.input}
              disabled={!esAdminLogueado}
            >
              {opcionesRol.map(op => (
                <option key={op.value} value={op.value}>
                  {op.label}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" style={styles.boton}>
            Registrarse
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
    backgroundColor: '#000000',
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

export default Registro;