import React, { useState } from 'react';
import './Contratos.css';

const ExportarContratos = ({ contratosSeleccionados, contratos }) => {
  const [showExportModal, setShowExportModal] = useState(false);
  const [formatoExportacion, setFormatoExportacion] = useState('pdf');
  const [incluirDocumentos, setIncluirDocumentos] = useState(true);
  const [rangoFechas, setRangoFechas] = useState({
    inicio: '',
    fin: ''
  });

  const formatosExportacion = [
    { value: 'pdf', label: 'PDF', icon: '📄' },
    { value: 'excel', label: 'Excel', icon: '📊' },
    { value: 'zip', label: 'ZIP con documentos', icon: '🗂️' },
    { value: 'csv', label: 'CSV', icon: '📋' }
  ];

  const handleExportar = () => {
    if (contratosSeleccionados.length === 0) {
      alert('Seleccione al menos un contrato para exportar');
      return;
    }

    const contratosAExportar = contratos.filter(c => 
      contratosSeleccionados.includes(c.id)
    );

    // Simular exportación
    alert(`Exportando ${contratosAExportar.length} contratos en formato ${formatoExportacion.toUpperCase()}`);
    
    // En una implementación real, aquí se generaría el archivo
    console.log('Contratos a exportar:', contratosAExportar);
    console.log('Formato:', formatoExportacion);
    console.log('Incluir documentos:', incluirDocumentos);
    
    setShowExportModal(false);
  };

  const handleExportarTodo = () => {
    // Exportar todos los contratos filtrados
    alert(`Exportando todos los contratos (${contratos.length}) en formato ${formatoExportacion.toUpperCase()}`);
    
    setShowExportModal(false);
  };

  const generarNombreArchivo = () => {
    const fecha = new Date().toISOString().split('T')[0];
    return `contratos_exportados_${fecha}.${formatoExportacion}`;
  };

  return (
    <div className="exportar-container">
      <button 
        className="btn btn-primary"
        onClick={() => setShowExportModal(true)}
        disabled={contratosSeleccionados.length === 0}
      >
        📊 Exportar ({contratosSeleccionados.length})
      </button>

      {/* Modal Exportación */}
      {showExportModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>📊 Exportar Contratos</h2>
              <button 
                className="btn-close"
                onClick={() => setShowExportModal(false)}
              >
                ✕
              </button>
            </div>
            
            <div className="exportar-form">
              <div className="form-section">
                <h3>📋 Opciones de Exportación</h3>
                
                <div className="form-group">
                  <label>Formato de Exportación</label>
                  <div className="formatos-grid">
                    {formatosExportacion.map(formato => (
                      <label key={formato.value} className="formato-option">
                        <input
                          type="radio"
                          name="formato"
                          value={formato.value}
                          checked={formatoExportacion === formato.value}
                          onChange={(e) => setFormatoExportacion(e.target.value)}
                        />
                        <div className="formato-card">
                          <div className="formato-icon">{formato.icon}</div>
                          <div className="formato-label">{formato.label}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={incluirDocumentos}
                      onChange={(e) => setIncluirDocumentos(e.target.checked)}
                    />
                    <span>📎 Incluir documentos adjuntos</span>
                  </label>
                  <small className="text-muted">
                    (Se incluirán todos los documentos relacionados con los contratos seleccionados)
                  </small>
                </div>

                <div className="form-group">
                  <label>Filtrar por Rango de Fechas (opcional)</label>
                  <div className="rango-fechas">
                    <input
                      type="date"
                      value={rangoFechas.inicio}
                      onChange={(e) => setRangoFechas(prev => ({ ...prev, inicio: e.target.value }))}
                      placeholder="Fecha inicio"
                      className="fecha-input"
                    />
                    <span className="fecha-separador">hasta</span>
                    <input
                      type="date"
                      value={rangoFechas.fin}
                      onChange={(e) => setRangoFechas(prev => ({ ...prev, fin: e.target.value }))}
                      placeholder="Fecha fin"
                      className="fecha-input"
                    />
                  </div>
                </div>

                <div className="resumen-exportacion">
                  <h4>📊 Resumen de Exportación</h4>
                  <div className="resumen-grid">
                    <div className="resumen-item">
                      <span className="resumen-label">Contratos seleccionados:</span>
                      <span className="resumen-valor">{contratosSeleccionados.length}</span>
                    </div>
                    <div className="resumen-item">
                      <span className="resumen-label">Formato:</span>
                      <span className="resumen-valor">
                        {formatosExportacion.find(f => f.value === formatoExportacion)?.label}
                      </span>
                    </div>
                    <div className="resumen-item">
                      <span className="resumen-label">Nombre archivo:</span>
                      <span className="resumen-valor">{generarNombreArchivo()}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowExportModal(false)}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleExportar}
                >
                  Exportar Seleccionados
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleExportarTodo}
                >
                  Exportar Todos
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExportarContratos;