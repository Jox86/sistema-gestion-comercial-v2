import React from 'react';

const ContratoDiagrama = ({ etapas, etapaActual, porcentajeCompletado }) => {
  return (
    <div className="diagrama-contrato">
      <div className="progreso-bar">
        <div 
          className="progreso-fill"
          style={{ width: `${porcentajeCompletado}%` }}
        />
      </div>
      <div className="etapas">
        {etapas.map((etapa) => (
          <div key={etapa.etapa} className="etapa">
            <div className={`etapa-punto ${etapa.completado ? 'completado' : ''}`}>
              {etapa.etapa}
            </div>
            <div className="etapa-info">
              <div className="etapa-nombre">{etapa.nombre}</div>
              <div className="etapa-descripcion">{etapa.descripcion}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContratoDiagrama;