import React, { createContext, useContext, useState } from 'react';

const ContratosContext = createContext(null);

export const useContratos = () => {
  const context = useContext(ContratosContext);
  if (!context) {
    throw new Error('useContratos debe ser usado dentro de ContratosProvider');
  }
  return context;
};

export const ContratosProvider = ({ children }) => {
  const [contratos, setContratos] = useState([]);

  return (
    <ContratosContext.Provider value={{ contratos, setContratos }}>
      {children}
    </ContratosContext.Provider>
  );
};