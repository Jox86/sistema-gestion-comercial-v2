import React, { useState } from 'react';

const BusquedaAvanzada = ({ onSearch, onClose }) => {
  const [filtros, setFiltros] = useState({
    nit: '',
    reup: '',
    fechaInicio: '',
    fechaFin: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = () => {
    onSearch(filtros);
  };

  return (
    <div className="busqueda-avanzada">
      <div className="busqueda-header">
        <h3>Búsqueda Avanzada</h3>
        <button onClick={onClose} className="btn-close">×</button>
      </div>
      <div className="busqueda-body">
        <div className="form-group">
          <label>NIT Empresa:</label>
          <input 
            type="text" 
            name="nit"
            placeholder="Ej: 123456789" 
            value={filtros.nit}
            onChange={handleInputChange}
          />
        </div>
        <div className="form-group">
          <label>REUP:</label>
          <input 
            type="text" 
            name="reup"
            placeholder="Ej: REUP-2024-001" 
            value={filtros.reup}
            onChange={handleInputChange}
          />
        </div>
        <div className="form-group">
          <label>Fecha Inicio:</label>
          <input 
            type="date" 
            name="fechaInicio"
            value={filtros.fechaInicio}
            onChange={handleInputChange}
          />
        </div>
        <div className="form-group">
          <label>Fecha Fin:</label>
          <input 
            type="date" 
            name="fechaFin"
            value={filtros.fechaFin}
            onChange={handleInputChange}
          />
        </div>
        <button className="btn-search" onClick={handleSearch}>
          Buscar
        </button>
      </div>
    </div>
  );
};

export default BusquedaAvanzada;