import React from 'react';
import './Perfil.css';

const Perfil = ({ user }) => {
  const currentUser = user || {
    name: 'Carlos Rodríguez',
    email: 'admin@empresa.com',
    role: 'Administrador',
    department: 'Comercial',
    avatar: 'CR',
    lastLogin: new Date().toLocaleString()
  };

  return (
    <div className="perfil">
      <div className="perfil-header">
        <h1>👤 Perfil de Usuario</h1>
        <p>Administra tu información personal y preferencias</p>
      </div>

      <div className="perfil-content">
        <div className="perfil-card">
          <div className="perfil-info">
            <div className="avatar-large">
              {currentUser.avatar}
            </div>
            <div className="perfil-details">
              <h2>{currentUser.name}</h2>
              <p className="perfil-email">{currentUser.email}</p>
              <div className="perfil-meta">
                <span className="badge badge-success">{currentUser.role}</span>
                <span className="perfil-department">📋 {currentUser.department}</span>
              </div>
            </div>
          </div>

          <div className="perfil-stats">
            <div className="stat-item">
              <div className="stat-value">24</div>
              <div className="stat-label">Contratos Activos</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">156</div>
              <div className="stat-label">Documentos</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">42</div>
              <div className="stat-label">Empresas</div>
            </div>
          </div>

          <div className="perfil-actions">
            <button className="btn-secondary">✏️ Editar Perfil</button>
            <button className="btn-secondary">🔑 Cambiar Contraseña</button>
          </div>
        </div>

        <div className="perfil-sections">
          <div className="section-card">
            <h3>📋 Información Personal</h3>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Nombre Completo:</span>
                <span className="info-value">{currentUser.name}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Correo Electrónico:</span>
                <span className="info-value">{currentUser.email}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Departamento:</span>
                <span className="info-value">{currentUser.department}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Rol:</span>
                <span className="info-value">{currentUser.role}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Último Acceso:</span>
                <span className="info-value">{currentUser.lastLogin}</span>
              </div>
            </div>
          </div>

          <div className="section-card">
            <h3>⚙️ Preferencias</h3>
            <div className="preferences">
              <div className="preference-item">
                <span>🌙 Modo Oscuro</span>
                <label className="switch">
                  <input type="checkbox" />
                  <span className="slider"></span>
                </label>
              </div>
              <div className="preference-item">
                <span>🔔 Notificaciones por Email</span>
                <label className="switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider"></span>
                </label>
              </div>
              <div className="preference-item">
                <span>📱 Notificaciones Push</span>
                <label className="switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider"></span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Perfil;