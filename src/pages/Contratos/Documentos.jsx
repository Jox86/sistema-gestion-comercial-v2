import React, { useState, useRef } from 'react';
import './Contratos.css';

const Documentos = ({ contratoId, documentos, onUploadDocumentos, onDownloadDocumento }) => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [tipoDocumento, setTipoDocumento] = useState('contrato');
  const [archivos, setArchivos] = useState([]);
  const fileInputRef = useRef(null);
  const dropzoneRef = useRef(null);

  const tiposDocumento = [
    { value: 'contrato', label: 'Contrato Firmado', icon: '📄' },
    { value: 'proforma', label: 'Proforma', icon: '📋' },
    { value: 'suplemento', label: 'Suplemento', icon: '📑' },
    { value: 'prefactura', label: 'Prefactura', icon: '🧾' },
    { value: 'dictamen', label: 'Dictamen', icon: '⚖️' },
    { value: 'licitacion', label: 'Carta de Licitación', icon: '📜' },
    { value: 'comite', label: 'Acta Comité', icon: '👥' },
    { value: 'catalogos', label: 'Catálogos', icon: '📚' },
    { value: 'certificado', label: 'Certificados', icon: '🏛️' },
    { value: 'anexo', label: 'Anexos Técnicos', icon: '📎' },
    { value: 'otro', label: 'Otros', icon: '📁' }
  ];

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    agregarArchivos(files);
  };

  const agregarArchivos = (files) => {
    const nuevosArchivos = files.map(file => ({
      id: Date.now() + Math.random(),
      file,
      nombre: file.name,
      tipo: tipoDocumento,
      size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      fecha: new Date().toISOString().split('T')[0]
    }));
    
    setArchivos(prev => [...prev, ...nuevosArchivos]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    if (dropzoneRef.current) {
      dropzoneRef.current.classList.add('drag-over');
    }
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    if (dropzoneRef.current) {
      dropzoneRef.current.classList.remove('drag-over');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (dropzoneRef.current) {
      dropzoneRef.current.classList.remove('drag-over');
    }
    const files = Array.from(e.dataTransfer.files);
    agregarArchivos(files);
  };

  const handleRemoveArchivo = (id) => {
    setArchivos(prev => prev.filter(archivo => archivo.id !== id));
  };

  const handleUpload = () => {
    if (archivos.length === 0) {
      alert('Seleccione al menos un archivo para subir');
      return;
    }

    const documentosSubidos = archivos.map(archivo => ({
      id: Date.now() + Math.random(),
      nombre: archivo.nombre,
      tipo: archivo.tipo,
      fecha: archivo.fecha,
      size: archivo.size,
      contratoId
    }));

    onUploadDocumentos(documentosSubidos);
    setArchivos([]);
    setShowUploadModal(false);
    alert(`${archivos.length} documento(s) subido(s) exitosamente`);
  };

  const handleDownloadAll = () => {
    documentos.forEach(doc => {
      onDownloadDocumento(doc);
    });
  };

  const getIconoTipo = (tipo) => {
    const tipoInfo = tiposDocumento.find(t => t.value === tipo);
    return tipoInfo ? tipoInfo.icon : '📁';
  };

  const getNombreTipo = (tipo) => {
    const tipoInfo = tiposDocumento.find(t => t.value === tipo);
    return tipoInfo ? tipoInfo.label : 'Otros';
  };

  return (
    <div className="documentos-container">
      <div className="documentos-header">
        <h3>📎 Documentos del Contrato ({documentos.length})</h3>
        <div className="documentos-actions">
          <button 
            className="btn btn-small btn-secondary"
            onClick={() => setShowUploadModal(true)}
          >
            📤 Subir Documentos
          </button>
          {documentos.length > 0 && (
            <button 
              className="btn btn-small btn-primary"
              onClick={handleDownloadAll}
            >
              ⬇️ Descargar Todos
            </button>
          )}
        </div>
      </div>

      <div className="documentos-grid">
        {documentos.map(doc => (
          <div key={doc.id} className="documento-card">
            <div className="documento-card-header">
              <div className="documento-icon">
                {getIconoTipo(doc.tipo)}
              </div>
              <div className="documento-info">
                <div className="documento-nombre">{doc.nombre}</div>
                <div className="documento-tipo">{getNombreTipo(doc.tipo)}</div>
              </div>
            </div>
            
            <div className="documento-card-body">
              <div className="documento-metadata">
                <div className="metadata-item">
                  <span className="metadata-label">Tamaño:</span>
                  <span className="metadata-value">{doc.size}</span>
                </div>
                <div className="metadata-item">
                  <span className="metadata-label">Fecha:</span>
                  <span className="metadata-value">{doc.fecha}</span>
                </div>
              </div>
              
              <div className="documento-actions">
                <button 
                  className="btn btn-small"
                  onClick={() => onDownloadDocumento(doc)}
                  title="Descargar"
                >
                  ⬇️ Descargar
                </button>
                <button 
                  className="btn btn-small btn-danger"
                  title="Eliminar"
                >
                  🗑️ Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Subir Documentos */}
      {showUploadModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>📤 Subir Documentos</h2>
              <button 
                className="btn-close"
                onClick={() => {
                  setShowUploadModal(false);
                  setArchivos([]);
                }}
              >
                ✕
              </button>
            </div>
            
            <div className="upload-modal-container">
              <div className="tipo-documento-selector">
                <label>Tipo de Documento:</label>
                <select 
                  value={tipoDocumento}
                  onChange={(e) => setTipoDocumento(e.target.value)}
                  className="tipo-select"
                >
                  {tiposDocumento.map(tipo => (
                    <option key={tipo.value} value={tipo.value}>
                      {tipo.icon} {tipo.label}
                    </option>
                  ))}
                </select>
              </div>
              
              <div 
                className="dropzone"
                ref={dropzoneRef}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="dropzone-icon">📎</div>
                <h3>Arrastra y suelta archivos aquí</h3>
                <p>o haz clic para seleccionar archivos</p>
                <p className="dropzone-hint">
                  Formatos aceptados: PDF, DOC, DOCX, XLS, XLSX, JPG, PNG, ZIP
                </p>
                <input
                  type="file"
                  ref={fileInputRef}
                  multiple
                  onChange={handleFileSelect}
                  style={{ display: 'none' }}
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.zip"
                />
              </div>

              {archivos.length > 0 && (
                <div className="archivos-preview">
                  <h4>Archivos seleccionados ({archivos.length})</h4>
                  <div className="preview-list">
                    {archivos.map(archivo => (
                      <div key={archivo.id} className="preview-item">
                        <div className="preview-icon">
                          {getIconoTipo(archivo.tipo)}
                        </div>
                        <div className="preview-info">
                          <div className="preview-nombre">{archivo.nombre}</div>
                          <div className="preview-details">
                            <span className="preview-tipo">{getNombreTipo(archivo.tipo)}</span>
                            <span className="preview-size">{archivo.size}</span>
                          </div>
                        </div>
                        <button 
                          className="btn-remove"
                          onClick={() => handleRemoveArchivo(archivo.id)}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="upload-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setShowUploadModal(false);
                    setArchivos([]);
                  }}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleUpload}
                  disabled={archivos.length === 0}
                >
                  Subir ({archivos.length}) Documento(s)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Documentos;