import React, { useState } from 'react';
import './Login.css';

const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await onLogin(credentials);
      if (rememberMe) {
        localStorage.setItem('rememberMe', 'true');
      }
    } catch (err) {
      setError('Credenciales incorrectas. Por favor, intente nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('Copiado al portapapeles');
    });
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo-container">
            <span className="logo-icon">🏢</span>
          </div>
          <h1>Sistema de Gestión Comercial</h1>
          <p>Ingrese sus credenciales para acceder al sistema</p>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">
              <span role="img" aria-label="email">📧</span> Correo Electrónico
            </label>
            <div className="input-wrapper">
              <input
                type="email"
                id="email"
                name="email"
                value={credentials.email}
                onChange={handleChange}
                placeholder="usuario@empresa.com"
                required
                autoComplete="username"
              />
              <span className="input-icon">📧</span>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">
              <span role="img" aria-label="password">🔒</span> Contraseña
            </label>
            <div className="password-input">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                autoComplete="current-password"
              />
              <span className="input-icon">🔒</span>
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          <div className="remember-forgot">
            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Recordarme
            </label>
            <a href="#" className="forgot-password">
              ¿Olvidó su contraseña?
            </a>
          </div>

          <button 
            type="submit" 
            className={`btn-login ${loading ? 'loading' : ''}`}
            disabled={loading}
          >
            {!loading && (
              <>
                <span className="btn-icon">🚪</span>
                <span>Ingresar al Sistema</span>
              </>
            )}
          </button>
        </form>

        <div className="login-footer">
          <div className="demo-credentials">
            <h3>
              <span role="img" aria-label="demo">👤</span> Credenciales Demo
            </h3>
            <div className="credential-item">
              <span className="credential-icon">📧</span>
              <span>admin@empresa.com</span>
              <button 
                className="copy-btn"
                onClick={() => copyToClipboard('admin@empresa.com')}
              >
                Copiar
              </button>
            </div>
            <div className="credential-item">
              <span className="credential-icon">🔑</span>
              <span>123456</span>
              <button 
                className="copy-btn"
                onClick={() => copyToClipboard('123456')}
              >
                Copiar
              </button>
            </div>
          </div>

          <p className="register-link">
            ¿No tiene una cuenta? <a href="#">Solicitar acceso</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;