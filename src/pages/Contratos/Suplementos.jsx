import React, { useState } from 'react';
import './Contratos.css';

const Suplementos = ({ contratoId, suplementos, onAddSuplemento, onUpdateSuplemento }) => {
  const [showNuevoSuplemento, setShowNuevoSuplemento] = useState(false);
  const [nuevoSuplemento, setNuevoSuplemento] = useState({
    tipo: 'prorroga',
    motivo: '',
    fechaInicio: '',
    fechaFin: '',
    montoAdicional: '',
    moneda: 'CUP',
    responsable: '',
    observaciones: ''
  });

  const tiposSuplemento = [
    { value: 'prorroga', label: 'Prórroga', icon: '⏱️' },
    { value: 'presupuesto', label: 'Aumento Presupuesto', icon: '💰' },
    { value: 'personal', label: 'Cambio de Personal', icon: '👥' },
    { value: 'alcance', label: 'Ampliación de Alcance', icon: '🎯' },
    { value: 'tecnico', label: 'Modificación Técnica', icon: '⚙️' },
    { value: 'administrativo', label: 'Modificación Administrativa', icon: '📋' }
  ];

  const handleInputChange = (field, value) => {
    setNuevoSuplemento(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const suplementoCompleto = {
      ...nuevoSuplemento,
      id: `SUP-${contratoId}-${suplementos.length + 1}`,
      fechaCreacion: new Date().toISOString().split('T')[0],
      estado: 'pendiente',
      contratoId
    };

    onAddSuplemento(suplementoCompleto);
    setShowNuevoSuplemento(false);
    setNuevoSuplemento({
      tipo: 'prorroga',
      motivo: '',
      fechaInicio: '',
      fechaFin: '',
      montoAdicional: '',
      moneda: 'CUP',
      responsable: '',
      observaciones: ''
    });
  };

  return (
    <div className="suplementos-container">
      <div className="suplementos-header">
        <h3>📄 Suplementos del Contrato</h3>
        <button 
          className="btn btn-small btn-primary"
          onClick={() => setShowNuevoSuplemento(true)}
        >
          ➕ Nuevo Suplemento
        </button>
      </div>

      <div className="suplementos-grid">
        {suplementos.map(sup => (
          <div key={sup.id} className={`suplemento-card ${sup.estado}`}>
            <div className="suplemento-card-header">
              <div className="suplemento-info">
                <span className="suplemento-id">{sup.id}</span>
                <span className={`suplemento-estado estado-${sup.estado}`}>
                  {sup.estado}
                </span>
              </div>
              <div className="suplemento-tipo">
                {tiposSuplemento.find(t => t.value === sup.tipo)?.icon} 
                {tiposSuplemento.find(t => t.value === sup.tipo)?.label}
              </div>
            </div>
            
            <div className="suplemento-card-body">
              <p className="suplemento-motivo">{sup.motivo}</p>
              
              <div className="suplemento-details">
                {sup.fechaInicio && sup.fechaFin && (
                  <div className="detail-item">
                    <span className="detail-label">Periodo:</span>
                    <span className="detail-value">{sup.fechaInicio} - {sup.fechaFin}</span>
                  </div>
                )}
                
                {sup.montoAdicional && (
                  <div className="detail-item">
                    <span className="detail-label">Monto Adicional:</span>
                    <span className="detail-value">
                      {sup.moneda === 'CUP' ? '₡' : sup.moneda === 'USD' ? '$' : 'MLC'}
                      {parseFloat(sup.montoAdicional).toLocaleString()}
                    </span>
                  </div>
                )}
                
                {sup.responsable && (
                  <div className="detail-item">
                    <span className="detail-label">Responsable:</span>
                    <span className="detail-value">{sup.responsable}</span>
                  </div>
                )}
              </div>
              
              {sup.observaciones && (
                <div className="suplemento-observaciones">
                  <strong>Observaciones:</strong> {sup.observaciones}
                </div>
              )}
              
              <div className="suplemento-card-footer">
                <span className="fecha-creacion">Creado: {sup.fechaCreacion}</span>
                <div className="suplemento-actions">
                  <button className="btn-action btn-small" title="Editar">✏️</button>
                  <button className="btn-action btn-small" title="Aprobar">✅</button>
                  <button className="btn-action btn-small btn-danger" title="Rechazar">❌</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Nuevo Suplemento */}
      {showNuevoSuplemento && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>📄 Nuevo Suplemento</h2>
              <button 
                className="btn-close"
                onClick={() => setShowNuevoSuplemento(false)}
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="nuevo-suplemento-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>Tipo de Suplemento *</label>
                  <select 
                    value={nuevoSuplemento.tipo}
                    onChange={(e) => handleInputChange('tipo', e.target.value)}
                    required
                  >
                    {tiposSuplemento.map(tipo => (
                      <option key={tipo.value} value={tipo.value}>
                        {tipo.icon} {tipo.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group full-width">
                  <label>Motivo/Justificación *</label>
                  <textarea
                    value={nuevoSuplemento.motivo}
                    onChange={(e) => handleInputChange('motivo', e.target.value)}
                    placeholder="Describa el motivo del suplemento..."
                    rows="3"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Fecha Inicio (si aplica)</label>
                  <input
                    type="date"
                    value={nuevoSuplemento.fechaInicio}
                    onChange={(e) => handleInputChange('fechaInicio', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Fecha Fin (si aplica)</label>
                  <input
                    type="date"
                    value={nuevoSuplemento.fechaFin}
                    onChange={(e) => handleInputChange('fechaFin', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Monto Adicional (si aplica)</label>
                  <input
                    type="number"
                    value={nuevoSuplemento.montoAdicional}
                    onChange={(e) => handleInputChange('montoAdicional', e.target.value)}
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>

                <div className="form-group">
                  <label>Moneda</label>
                  <select 
                    value={nuevoSuplemento.moneda}
                    onChange={(e) => handleInputChange('moneda', e.target.value)}
                  >
                    <option value="CUP">CUP</option>
                    <option value="USD">USD</option>
                    <option value="MLC">MLC</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Responsable</label>
                  <input
                    type="text"
                    value={nuevoSuplemento.responsable}
                    onChange={(e) => handleInputChange('responsable', e.target.value)}
                    placeholder="Nombre del responsable"
                  />
                </div>

                <div className="form-group full-width">
                  <label>Observaciones</label>
                  <textarea
                    value={nuevoSuplemento.observaciones}
                    onChange={(e) => handleInputChange('observaciones', e.target.value)}
                    placeholder="Observaciones adicionales..."
                    rows="2"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowNuevoSuplemento(false)}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  Crear Suplemento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Suplementos;