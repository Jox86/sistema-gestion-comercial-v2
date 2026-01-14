import React, { useState, useEffect } from 'react';
import './Configuraciones.css';

// Datos simulados para configuraciones (igual que antes)
const configuracionesIniciales = {
  // ... (mantén los mismos datos)
};

const opcionesMoneda = [
  { value: 'USD', label: 'Dólar Americano (USD)' },
  { value: 'CUP', label: 'Peso Cubano (CUP)' },
  { value: 'EUR', label: 'Euro (EUR)' }
];

const opcionesZonaHoraria = [
  { value: 'America/Havana', label: 'Havana (UTC-5)' },
  { value: 'America/New_York', label: 'New York (UTC-5)' },
  { value: 'America/Los_Angeles', label: 'Los Angeles (UTC-8)' },
  { value: 'Europe/Madrid', label: 'Madrid (UTC+1)' }
];

const opcionesIdioma = [
  { value: 'es', label: 'Español' },
  { value: 'en', label: 'English' },
  { value: 'fr', label: 'Français' }
];

const opcionesFormatoFecha = [
  { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
  { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
  { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' }
];

const Configuraciones = () => {
  const [configuraciones, setConfiguraciones] = useState(configuracionesIniciales);
  const [activeTab, setActiveTab] = useState('general');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [nuevoUsuario, setNuevoUsuario] = useState({
    nombre: '',
    email: '',
    rol: 'Analista',
    departamento: 'Comercial'
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false
  });

  useEffect(() => {
    // Simular carga de configuraciones
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleInputChange = (section, field, value) => {
    setConfiguraciones(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleArrayChange = (section, index, field, value) => {
    setConfiguraciones(prev => ({
      ...prev,
      [section]: prev[section].map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const handleSaveConfiguracion = () => {
    setSaving(true);
    // Simular guardado
    setTimeout(() => {
      alert('Configuraciones guardadas exitosamente');
      setSaving(false);
    }, 1000);
  };

  const handleResetConfiguracion = () => {
    if (window.confirm('¿Está seguro de restablecer todas las configuraciones?')) {
      setConfiguraciones(configuracionesIniciales);
      alert('Configuraciones restablecidas');
    }
  };

  const handleCrearUsuario = () => {
    const nuevoUsuarioObj = {
      id: configuraciones.usuarios.length + 1,
      ...nuevoUsuario,
      estado: 'Activo',
      fechaCreacion: new Date().toISOString().split('T')[0],
      ultimoAcceso: new Date().toISOString().split('T')[0]
    };

    setConfiguraciones(prev => ({
      ...prev,
      usuarios: [...prev.usuarios, nuevoUsuarioObj]
    }));

    setNuevoUsuario({
      nombre: '',
      email: '',
      rol: 'Analista',
      departamento: 'Comercial'
    });

    alert('Usuario creado exitosamente');
  };

  const handleEliminarUsuario = (id) => {
    if (window.confirm('¿Está seguro de eliminar este usuario?')) {
      setConfiguraciones(prev => ({
        ...prev,
        usuarios: prev.usuarios.filter(user => user.id !== id)
      }));
      alert('Usuario eliminado');
    }
  };

  const handleCambiarEstadoUsuario = (id, nuevoEstado) => {
    setConfiguraciones(prev => ({
      ...prev,
      usuarios: prev.usuarios.map(user => 
        user.id === id ? { ...user, estado: nuevoEstado } : user
      )
    }));
    alert(`Usuario ${nuevoEstado === 'Activo' ? 'activado' : 'desactivado'}`);
  };

  const handlePasswordChange = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('Las contraseñas nuevas no coinciden');
      return;
    }

    if (passwordData.newPassword.length < configuraciones.seguridad.longitudMinima) {
      alert(`La contraseña debe tener al menos ${configuraciones.seguridad.longitudMinima} caracteres`);
      return;
    }

    // Simular cambio de contraseña
    setTimeout(() => {
      alert('Contraseña cambiada exitosamente');
      setShowPasswordModal(false);
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    }, 1000);
  };

  const handleBackupManual = () => {
    setLoading(true);
    setTimeout(() => {
      alert('Backup manual iniciado. Se notificará cuando finalice.');
      setLoading(false);
    }, 1500);
  };

  const handleExpurgoManual = () => {
    if (window.confirm('¿Está seguro de ejecutar el expurgo manual? Esta acción no se puede deshacer.')) {
      setLoading(true);
      setTimeout(() => {
        alert('Expurgo manual completado');
        setLoading(false);
      }, 2000);
    }
  };

  const togglePasswordVisibility = (field) => {
    setShowPassword(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  if (loading) {
    return (
      <div className="configuraciones-loading">
        <div className="loading-spinner"></div>
        <p>Cargando configuraciones...</p>
      </div>
    );
  }

  return (
    <div className="configuraciones">
      {/* Header */}
      <div className="configuraciones-header">
        <div>
          <h1 className="configuraciones-title">
            ⚙️ Configuraciones del Sistema
          </h1>
          <p className="configuraciones-subtitle">
            Administra las configuraciones generales, usuarios y seguridad del sistema
          </p>
        </div>
        <div className="configuraciones-actions">
          <button 
            className="btn-secondary"
            onClick={handleResetConfiguracion}
          >
            🔄 Restablecer
          </button>
          <button 
            className="btn-primary"
            onClick={handleSaveConfiguracion}
            disabled={saving}
          >
            💾 {saving ? 'Guardando...' : 'Guardar Cambios'}
          </button>
        </div>
      </div>

      {/* Tabs de Navegación */}
      <div className="config-tabs">
        <button 
          className={`config-tab ${activeTab === 'general' ? 'active' : ''}`}
          onClick={() => setActiveTab('general')}
        >
          ⚙️ General
        </button>
        <button 
          className={`config-tab ${activeTab === 'usuarios' ? 'active' : ''}`}
          onClick={() => setActiveTab('usuarios')}
        >
          👥 Usuarios
        </button>
        <button 
          className={`config-tab ${activeTab === 'roles' ? 'active' : ''}`}
          onClick={() => setActiveTab('roles')}
        >
          🔑 Roles y Permisos
        </button>
        <button 
          className={`config-tab ${activeTab === 'notificaciones' ? 'active' : ''}`}
          onClick={() => setActiveTab('notificaciones')}
        >
          🔔 Notificaciones
        </button>
        <button 
          className={`config-tab ${activeTab === 'retencion' ? 'active' : ''}`}
          onClick={() => setActiveTab('retencion')}
        >
          📁 Retención
        </button>
        <button 
          className={`config-tab ${activeTab === 'backup' ? 'active' : ''}`}
          onClick={() => setActiveTab('backup')}
        >
          💾 Backup
        </button>
        <button 
          className={`config-tab ${activeTab === 'seguridad' ? 'active' : ''}`}
          onClick={() => setActiveTab('seguridad')}
        >
          🛡️ Seguridad
        </button>
      </div>

      {/* Contenido de las Tabs */}
      <div className="config-content">
        {/* Tab: General */}
        {activeTab === 'general' && (
          <div className="config-section fade-in">
            <h3 className="config-section-title">
              ⚙️ Configuración General
            </h3>
            
            <div className="config-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Nombre de la Empresa *</label>
                  <input
                    type="text"
                    value={configuraciones.general.nombreEmpresa}
                    onChange={(e) => handleInputChange('general', 'nombreEmpresa', e.target.value)}
                    placeholder="Ingrese el nombre de la empresa"
                  />
                </div>
                <div className="form-group">
                  <label>NIT *</label>
                  <input
                    type="text"
                    value={configuraciones.general.nit}
                    onChange={(e) => handleInputChange('general', 'nit', e.target.value)}
                    placeholder="Número de identificación tributaria"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Dirección</label>
                  <input
                    type="text"
                    value={configuraciones.general.direccion}
                    onChange={(e) => handleInputChange('general', 'direccion', e.target.value)}
                    placeholder="Dirección completa"
                  />
                </div>
                <div className="form-group">
                  <label>Teléfono</label>
                  <input
                    type="text"
                    value={configuraciones.general.telefono}
                    onChange={(e) => handleInputChange('general', 'telefono', e.target.value)}
                    placeholder="Número de teléfono"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email de Contacto</label>
                  <input
                    type="email"
                    value={configuraciones.general.email}
                    onChange={(e) => handleInputChange('general', 'email', e.target.value)}
                    placeholder="correo@empresa.com"
                  />
                </div>
                <div className="form-group">
                  <label>Moneda Principal</label>
                  <select
                    value={configuraciones.general.moneda}
                    onChange={(e) => handleInputChange('general', 'moneda', e.target.value)}
                  >
                    {opcionesMoneda.map(opcion => (
                      <option key={opcion.value} value={opcion.value}>
                        {opcion.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Zona Horaria</label>
                  <select
                    value={configuraciones.general.zonaHoraria}
                    onChange={(e) => handleInputChange('general', 'zonaHoraria', e.target.value)}
                  >
                    {opcionesZonaHoraria.map(opcion => (
                      <option key={opcion.value} value={opcion.value}>
                        {opcion.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Idioma</label>
                  <select
                    value={configuraciones.general.idioma}
                    onChange={(e) => handleInputChange('general', 'idioma', e.target.value)}
                  >
                    {opcionesIdioma.map(opcion => (
                      <option key={opcion.value} value={opcion.value}>
                        {opcion.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Formato de Fecha</label>
                  <select
                    value={configuraciones.general.formatoFecha}
                    onChange={(e) => handleInputChange('general', 'formatoFecha', e.target.value)}
                  >
                    {opcionesFormatoFecha.map(opcion => (
                      <option key={opcion.value} value={opcion.value}>
                        {opcion.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Usuarios */}
        {activeTab === 'usuarios' && (
          <div className="config-section fade-in">
            <h3 className="config-section-title">
              👥 Gestión de Usuarios
            </h3>

            {/* Formulario para nuevo usuario */}
            <div className="nuevo-usuario-card">
              <h4>➕ Agregar Nuevo Usuario</h4>
              <div className="nuevo-usuario-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Nombre Completo *</label>
                    <input
                      type="text"
                      value={nuevoUsuario.nombre}
                      onChange={(e) => setNuevoUsuario(prev => ({ ...prev, nombre: e.target.value }))}
                      placeholder="Ej: Ana García"
                    />
                  </div>
                  <div className="form-group">
                    <label>Email *</label>
                    <input
                      type="email"
                      value={nuevoUsuario.email}
                      onChange={(e) => setNuevoUsuario(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="ejemplo@empresa.com"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Rol</label>
                    <select
                      value={nuevoUsuario.rol}
                      onChange={(e) => setNuevoUsuario(prev => ({ ...prev, rol: e.target.value }))}
                    >
                      <option value="Administrador">Administrador</option>
                      <option value="Gerente">Gerente</option>
                      <option value="Analista">Analista</option>
                      <option value="Revisor">Revisor</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Departamento</label>
                    <select
                      value={nuevoUsuario.departamento}
                      onChange={(e) => setNuevoUsuario(prev => ({ ...prev, departamento: e.target.value }))}
                    >
                      <option value="Comercial">Comercial</option>
                      <option value="Contratos">Contratos</option>
                      <option value="Jurídico">Jurídico</option>
                      <option value="Finanzas">Finanzas</option>
                    </select>
                  </div>
                </div>
                <button 
                  className="btn-primary"
                  onClick={handleCrearUsuario}
                  disabled={!nuevoUsuario.nombre || !nuevoUsuario.email}
                >
                  👤 Crear Usuario
                </button>
              </div>
            </div>

            {/* Tabla de usuarios */}
            <div className="usuarios-table-container">
              <h4>Usuarios Registrados ({configuraciones.usuarios.length})</h4>
              <div className="table-responsive">
                <table className="usuarios-table">
                  <thead>
                    <tr>
                      <th>Nombre</th>
                      <th>Email</th>
                      <th>Rol</th>
                      <th>Departamento</th>
                      <th>Estado</th>
                      <th>Último Acceso</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {configuraciones.usuarios.map(usuario => (
                      <tr key={usuario.id}>
                        <td>
                          <div className="user-info">
                            <div className="user-avatar">
                              {usuario.nombre.charAt(0)}
                            </div>
                            <div className="user-details">
                              <strong>{usuario.nombre}</strong>
                              <small>Creado: {usuario.fechaCreacion}</small>
                            </div>
                          </div>
                        </td>
                        <td>{usuario.email}</td>
                        <td>
                          <span className={`badge rol-${usuario.rol.toLowerCase()}`}>
                            {usuario.rol}
                          </span>
                        </td>
                        <td>{usuario.departamento}</td>
                        <td>
                          <span className={`badge estado-${usuario.estado.toLowerCase()}`}>
                            {usuario.estado}
                          </span>
                        </td>
                        <td>{usuario.ultimoAcceso}</td>
                        <td>
                          <div className="acciones-usuario">
                            <button 
                              className="btn-action"
                              onClick={() => handleCambiarEstadoUsuario(
                                usuario.id, 
                                usuario.estado === 'Activo' ? 'Inactivo' : 'Activo'
                              )}
                              title={usuario.estado === 'Activo' ? 'Desactivar' : 'Activar'}
                            >
                              {usuario.estado === 'Activo' ? '❌' : '✅'}
                            </button>
                            <button 
                              className="btn-action"
                              onClick={() => setShowPasswordModal(true)}
                              title="Cambiar contraseña"
                            >
                              🔑
                            </button>
                            <button 
                              className="btn-action btn-danger"
                              onClick={() => handleEliminarUsuario(usuario.id)}
                              title="Eliminar"
                            >
                              🗑️
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Roles y Permisos */}
        {activeTab === 'roles' && (
          <div className="config-section fade-in">
            <h3 className="config-section-title">
              🔑 Roles y Permisos
            </h3>

            <div className="roles-grid">
              {configuraciones.roles.map(rol => (
                <div key={rol.id} className="rol-card">
                  <div className="rol-header">
                    <h4>{rol.nombre}</h4>
                    <span className="rol-badge">{rol.permisos.length} permisos</span>
                  </div>
                  <p className="rol-descripcion">{rol.descripcion}</p>
                  
                  <div className="permisos-list">
                    <h5>Permisos:</h5>
                    <div className="permisos-grid">
                      {rol.permisos.map((permiso, index) => (
                        <span key={index} className="permiso-badge">
                          {permiso}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="rol-actions">
                    <button className="btn-secondary">
                      ✏️ Editar
                    </button>
                    <button className="btn-secondary">
                      👥 Asignar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Notificaciones */}
        {activeTab === 'notificaciones' && (
          <div className="config-section fade-in">
            <h3 className="config-section-title">
              🔔 Configuración de Notificaciones
            </h3>

            <div className="config-form">
              <h4>Notificaciones por Correo</h4>
              <div className="checkbox-group">
                {Object.entries(configuraciones.notificaciones.correos).map(([key, value]) => (
                  <label key={key} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={(e) => handleInputChange('notificaciones', 'correos', {
                        ...configuraciones.notificaciones.correos,
                        [key]: e.target.checked
                      })}
                    />
                    <span>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</span>
                  </label>
                ))}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Frecuencia de Envío</label>
                  <select
                    value={configuraciones.notificaciones.frecuencia}
                    onChange={(e) => handleInputChange('notificaciones', 'frecuencia', e.target.value)}
                  >
                    <option value="inmediata">Inmediata</option>
                    <option value="diaria">Diaria</option>
                    <option value="semanal">Semanal</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Hora de Envío (diario)</label>
                  <input
                    type="time"
                    value={configuraciones.notificaciones.horaEnvio}
                    onChange={(e) => handleInputChange('notificaciones', 'horaEnvio', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>CC/BCC Adicionales</label>
                <textarea
                  value={configuraciones.notificaciones.copiasOcultas.join(', ')}
                  onChange={(e) => handleInputChange('notificaciones', 'copiasOcultas', e.target.value.split(', '))}
                  placeholder="Separar emails por comas"
                  rows={3}
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab: Retención */}
        {activeTab === 'retencion' && (
          <div className="config-section fade-in">
            <h3 className="config-section-title">
              📁 Políticas de Retención y Expurgo
            </h3>

            <div className="config-form">
              <h4>Períodos de Retención (años)</h4>
              <div className="form-row">
                <div className="form-group">
                  <label>Contratos Activos</label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={configuraciones.retencion.contratosActivos}
                    onChange={(e) => handleInputChange('retencion', 'contratosActivos', parseInt(e.target.value))}
                  />
                  <small>Después de finalizados</small>
                </div>
                <div className="form-group">
                  <label>Contratos Finalizados</label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={configuraciones.retencion.contratosFinalizados}
                    onChange={(e) => handleInputChange('retencion', 'contratosFinalizados', parseInt(e.target.value))}
                  />
                  <small>Período máximo de archivo</small>
                </div>
                <div className="form-group">
                  <label>Documentos de Soporte</label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={configuraciones.retencion.documentosSoporte}
                    onChange={(e) => handleInputChange('retencion', 'documentosSoporte', parseInt(e.target.value))}
                  />
                  <small>Facturas, recibos, etc.</small>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Frecuencia de Expurgo</label>
                  <select
                    value={configuraciones.retencion.frecuenciaExpurgo}
                    onChange={(e) => handleInputChange('retencion', 'frecuenciaExpurgo', e.target.value)}
                  >
                    <option value="diaria">Diaria</option>
                    <option value="semanal">Semanal</option>
                    <option value="mensual">Mensual</option>
                    <option value="trimestral">Trimestral</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Último Expurgo</label>
                  <input
                    type="text"
                    value={configuraciones.retencion.ultimoExpurgo}
                    readOnly
                    className="readonly"
                  />
                  <small>Fecha del último proceso</small>
                </div>
              </div>

              <div className="action-buttons">
                <button 
                  className="btn-secondary btn-warning"
                  onClick={handleExpurgoManual}
                >
                  🔄 Ejecutar Expurgo Manual
                </button>
                <button className="btn-secondary">
                  📥 Descargar Reporte
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Backup */}
        {activeTab === 'backup' && (
          <div className="config-section fade-in">
            <h3 className="config-section-title">
              💾 Sistema de Backup
            </h3>

            <div className="backup-status">
              <div className="status-card">
                <h4>Estado del Último Backup</h4>
                <div className="status-info">
                  <span className={`status-indicator ${configuraciones.backup.estado.toLowerCase()}`}>
                    {configuraciones.backup.estado}
                  </span>
                  <p>Fecha: {configuraciones.backup.ultimoBackup}</p>
                </div>
              </div>
            </div>

            <div className="config-form">
              <h4>Configuración de Backup</h4>
              <div className="form-row">
                <div className="form-group">
                  <label>Frecuencia</label>
                  <select
                    value={configuraciones.backup.frecuencia}
                    onChange={(e) => handleInputChange('backup', 'frecuencia', e.target.value)}
                  >
                    <option value="diaria">Diaria</option>
                    <option value="semanal">Semanal</option>
                    <option value="mensual">Mensual</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Hora Programada</label>
                  <input
                    type="time"
                    value={configuraciones.backup.hora}
                    onChange={(e) => handleInputChange('backup', 'hora', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Mantener Copias (días)</label>
                  <input
                    type="number"
                    min="1"
                    max="365"
                    value={configuraciones.backup.mantenerCopias}
                    onChange={(e) => handleInputChange('backup', 'mantenerCopias', parseInt(e.target.value))}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Destino del Backup</label>
                <select
                  value={configuraciones.backup.destino}
                  onChange={(e) => handleInputChange('backup', 'destino', e.target.value)}
                >
                  <option value="servidor_local">Servidor Local</option>
                  <option value="nube_privada">Nube Privada</option>
                  <option value="disco_externo">Disco Externo</option>
                  <option value="multiples_destinos">Múltiples Destinos</option>
                </select>
              </div>

              <div className="action-buttons">
                <button 
                  className="btn-primary"
                  onClick={handleBackupManual}
                  disabled={loading}
                >
                  💾 {loading ? 'Iniciando Backup...' : 'Iniciar Backup Manual'}
                </button>
                <button className="btn-secondary">
                  📥 Ver Historial
                </button>
                <button className="btn-secondary">
                  📤 Restaurar Backup
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Seguridad */}
        {activeTab === 'seguridad' && (
          <div className="config-section fade-in">
            <h3 className="config-section-title">
              🛡️ Configuración de Seguridad
            </h3>

            <div className="config-form">
              <h4>Políticas de Contraseñas</h4>
              <div className="form-row">
                <div className="form-group">
                  <label>Complejidad Mínima</label>
                  <select
                    value={configuraciones.seguridad.complejidadClave}
                    onChange={(e) => handleInputChange('seguridad', 'complejidadClave', e.target.value)}
                  >
                    <option value="baja">Baja</option>
                    <option value="media">Media</option>
                    <option value="alta">Alta</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Longitud Mínima</label>
                  <input
                    type="number"
                    min="6"
                    max="20"
                    value={configuraciones.seguridad.longitudMinima}
                    onChange={(e) => handleInputChange('seguridad', 'longitudMinima', parseInt(e.target.value))}
                  />
                  <small>caracteres</small>
                </div>
                <div className="form-group">
                  <label>Expiración (días)</label>
                  <input
                    type="number"
                    min="30"
                    max="365"
                    value={configuraciones.seguridad.expiracionClave}
                    onChange={(e) => handleInputChange('seguridad', 'expiracionClave', parseInt(e.target.value))}
                  />
                  <small>0 = nunca expira</small>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Intentos Fallidos Máximos</label>
                  <input
                    type="number"
                    min="3"
                    max="10"
                    value={configuraciones.seguridad.intentosFallidos}
                    onChange={(e) => handleInputChange('seguridad', 'intentosFallidos', parseInt(e.target.value))}
                  />
                </div>
                <div className="form-group">
                  <label>Bloqueo Temporal (minutos)</label>
                  <input
                    type="number"
                    min="5"
                    max="240"
                    value={configuraciones.seguridad.bloqueoTemporal}
                    onChange={(e) => handleInputChange('seguridad', 'bloqueoTemporal', parseInt(e.target.value))}
                  />
                  <small>0 = bloqueo permanente</small>
                </div>
              </div>

              <div className="checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={configuraciones.seguridad.autenticacionDoble}
                    onChange={(e) => handleInputChange('seguridad', 'autenticacionDoble', e.target.checked)}
                  />
                  <span>Habilitar Autenticación de Dos Factores (2FA)</span>
                </label>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={configuraciones.seguridad.sesionesMultiples}
                    onChange={(e) => handleInputChange('seguridad', 'sesionesMultiples', e.target.checked)}
                  />
                  <span>Permitir Múltiples Sesiones</span>
                </label>
              </div>

              <div className="action-buttons">
                <button 
                  className="btn-primary"
                  onClick={() => setShowPasswordModal(true)}
                >
                  🔑 Cambiar Contraseña
                </button>
                <button className="btn-secondary">
                  👁️ Ver Registros de Acceso
                </button>
                <button className="btn-secondary">
                  🛡️ Auditoría de Seguridad
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal para Cambiar Contraseña */}
      {showPasswordModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>🔑 Cambiar Contraseña</h3>
              <button onClick={() => setShowPasswordModal(false)} className="btn-close">
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Contraseña Actual</label>
                <div className="password-input">
                  <input
                    type={showPassword.current ? "text" : "password"}
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData(prev => ({ ...prev, currentPassword: e.target.value }))}
                    placeholder="Ingrese su contraseña actual"
                  />
                  <button 
                    className="btn-password-toggle"
                    onClick={() => togglePasswordVisibility('current')}
                  >
                    {showPassword.current ? '👁️‍🗨️' : '👁️'}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label>Nueva Contraseña</label>
                <div className="password-input">
                  <input
                    type={showPassword.new ? "text" : "password"}
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData(prev => ({ ...prev, newPassword: e.target.value }))}
                    placeholder="Mínimo 8 caracteres"
                  />
                  <button 
                    className="btn-password-toggle"
                    onClick={() => togglePasswordVisibility('new')}
                  >
                    {showPassword.new ? '👁️‍🗨️' : '👁️'}
                  </button>
                </div>
                <small>Debe contener al menos una mayúscula, una minúscula, un número y un carácter especial</small>
              </div>

              <div className="form-group">
                <label>Confirmar Nueva Contraseña</label>
                <div className="password-input">
                  <input
                    type={showPassword.confirm ? "text" : "password"}
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                    placeholder="Repita la nueva contraseña"
                  />
                  <button 
                    className="btn-password-toggle"
                    onClick={() => togglePasswordVisibility('confirm')}
                  >
                    {showPassword.confirm ? '👁️‍🗨️' : '👁️'}
                  </button>
                </div>
              </div>

              <div className="password-strength">
                <div className="strength-meter">
                  <div 
                    className="strength-fill"
                    style={{ 
                      width: `${(passwordData.newPassword.length / 12) * 100}%`,
                      backgroundColor: passwordData.newPassword.length >= 8 ? '#10B981' : '#EF4444'
                    }}
                  />
                </div>
                <small>
                  Fortaleza: {passwordData.newPassword.length >= 8 ? 'Fuerte' : 'Débil'}
                </small>
              </div>
            </div>
            <div className="modal-footer">
              <button 
                className="btn-secondary"
                onClick={() => setShowPasswordModal(false)}
              >
                Cancelar
              </button>
              <button 
                className="btn-primary"
                onClick={handlePasswordChange}
                disabled={!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword}
              >
                Cambiar Contraseña
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Configuraciones;