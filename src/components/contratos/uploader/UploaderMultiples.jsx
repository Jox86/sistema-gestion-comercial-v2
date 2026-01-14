import React, { useState } from 'react';

const UploaderMultiples = ({ onClose, onUploadComplete, contratoId }) => {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles(prev => [...prev, ...droppedFiles]);
  };

  const handleUpload = async () => {
    setUploading(true);
    try {
      // Simular subida de archivos
      await new Promise(resolve => setTimeout(resolve, 1000));
      onUploadComplete(files);
      setUploading(false);
    } catch (error) {
      console.error('Error al subir archivos:', error);
      setUploading(false);
    }
  };

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="uploader-multiples">
      <div className="uploader-header">
        <h3>Subida Múltiple de Documentos</h3>
        <button onClick={onClose} className="btn-close">×</button>
      </div>
      <div className="uploader-body">
        <p>Contrato: {contratoId}</p>
        
        <div 
          className="drop-zone"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <p>Arrastra y suelta archivos aquí o</p>
          <label className="btn-select">
            Seleccionar archivos
            <input 
              type="file" 
              multiple 
              onChange={handleFileSelect}
              style={{ display: 'none' }}
            />
          </label>
        </div>

        {files.length > 0 && (
          <div className="files-list">
            <h4>Archivos seleccionados ({files.length})</h4>
            <ul>
              {files.map((file, index) => (
                <li key={index}>
                  <span>{file.name} ({Math.round(file.size / 1024)} KB)</span>
                  <button onClick={() => removeFile(index)} className="btn-remove">
                    ×
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="uploader-actions">
          <button className="btn-cancel" onClick={onClose}>
            Cancelar
          </button>
          <button 
            className="btn-upload" 
            onClick={handleUpload}
            disabled={files.length === 0 || uploading}
          >
            {uploading ? 'Subiendo...' : 'Subir Archivos'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploaderMultiples;