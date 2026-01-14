import React, { useState, useEffect, useRef } from 'react';
import './Contratos.css';

const Contratos = () => {
  // Estados principales
  const [contratos, setContratos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('todos');
  const [filtroTipo, setFiltroTipo] = useState('todos');
  const [filtroInstitucion, setFiltroInstitucion] = useState('todos');
  const [filtroMoneda, setFiltroMoneda] = useState('todos');
  const [contratoExpandido, setContratoExpandido] = useState(null);
  const [selectedContratos, setSelectedContratos] = useState([]);
  const [showNuevoContrato, setShowNuevoContrato] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [contratoSeleccionadoUpload, setContratoSeleccionadoUpload] = useState(null);
  const [documentos, setDocumentos] = useState([]);
  
  // Estados para nuevo contrato
  const [nuevoContrato, setNuevoContrato] = useState({
    tipo: 'compra_venta',
    institucion: 'UH',
    empresa: '',
    nit: '',
    reup: '',
    objeto: '',
    monto: '',
    moneda: 'CUP',
    fechaInicio: '',
    fechaFin: '',
    tiempoVigencia: '12',
    responsablesFirma: [{ nombre: '', cargo: '' }],
    cuentasBancarias: [{ banco: '', cuenta: '', moneda: 'CUP' }]
  });

  // Referencias para el dropzone
  const fileInputRef = useRef(null);
  const dropzoneRef = useRef(null);

  // Datos de ejemplo para contratos
  const contratosIniciales = [
    {
      id: 'CT-2024-001',
      codigo: 'CT001/2024',
      tipo: 'compra_venta',
      institucion: 'UH',
      empresa: {
        nombre: 'Tech Solutions SA',
        nit: '123456789',
        reup: 'REUP-2024-001',
        direccion: 'Calle Principal #123, Ciudad',
        telefono: '+53 12345678',
        email: 'contacto@techsolutions.cu',
        representante: 'Carlos Martínez'
      },
      objeto: 'Suministro de equipos informáticos',
      monto: '45000',
      moneda: 'USD',
      fechaInicio: '2024-01-15',
      fechaFin: '2024-12-31',
      tiempoVigencia: '12',
      estado: 'activo',
      responsablesFirma: [
        { nombre: 'Dr. Ana García', cargo: 'Rectora' },
        { nombre: 'Lic. Carlos López', cargo: 'Director Financiero' }
      ],
      cuentasBancarias: [
        { banco: 'BANDEC', cuenta: '1234567890123456', moneda: 'CUP' },
        { banco: 'BPA', cuenta: '9876543210987654', moneda: 'USD' }
      ],
      documentos: [
        { id: 1, nombre: 'Contrato firmado.pdf', tipo: 'contrato', fecha: '2024-01-20', size: '2.4 MB' },
        { id: 2, nombre: 'Anexo técnico.docx', tipo: 'anexo', fecha: '2024-01-18', size: '1.8 MB' },
        { id: 3, nombre: 'Dictamen jurídico.pdf', tipo: 'dictamen', fecha: '2024-01-22', size: '1.2 MB' }
      ],
      suplementos: [
        { id: 'S-001', tipo: 'prórroga', fecha: '2024-06-15', motivo: 'Extensión de plazo por 3 meses', estado: 'aprobado' }
      ],
      historial: [
        { fecha: '2024-01-10', accion: 'Dictamen jurídico aprobado', usuario: 'Jurídico Dept' },
        { fecha: '2024-01-15', accion: 'Contrato firmado', usuario: 'Ana García' },
        { fecha: '2024-06-15', accion: 'Suplemento de prórroga aprobado', usuario: 'Carlos López' }
      ],
      diasParaVencer: 90
    },
    {
      id: 'CT-2024-002',
      codigo: 'CT002/2024',
      tipo: 'mantenimiento',
      institucion: 'UPA-UH',
      empresa: {
        nombre: 'Construcciones Modernas',
        nit: '987654321',
        reup: 'REUP-2024-002',
        direccion: 'Avenida Central #456, Ciudad',
        telefono: '+53 87654321',
        email: 'info@construccionesmodernas.cu',
        representante: 'María López'
      },
      objeto: 'Mantenimiento de infraestructura universitaria',
      monto: '120000',
      moneda: 'CUP',
      fechaInicio: '2024-02-01',
      fechaFin: '2024-11-30',
      tiempoVigencia: '10',
      estado: 'en_revision',
      responsablesFirma: [
        { nombre: 'Ing. Roberto Díaz', cargo: 'Director de Infraestructura' }
      ],
      cuentasBancarias: [
        { banco: 'BANDEC', cuenta: '6543210987654321', moneda: 'CUP' }
      ],
      documentos: [
        { id: 1, nombre: 'Proforma contrato.pdf', tipo: 'proforma', fecha: '2024-01-25', size: '3.1 MB' },
        { id: 2, nombre: 'Plano técnico.pdf', tipo: 'anexo', fecha: '2024-01-28', size: '5.2 MB' }
      ],
      suplementos: [],
      historial: [
        { fecha: '2024-01-20', accion: 'Solicitud de dictamen enviada', usuario: 'Carlos López' },
        { fecha: '2024-01-25', accion: 'En revisión jurídica', usuario: 'Jurídico Dept' }
      ],
      diasParaVencer: null
    },
    {
      id: 'CT-2024-003',
      codigo: 'CT003/2024',
      tipo: 'compra_venta',
      institucion: 'Fundacion-UH',
      empresa: {
        nombre: 'Logística Integral',
        nit: '456789123',
        reup: 'REUP-2024-003',
        direccion: 'Calle Secundaria #789, Ciudad',
        telefono: '+53 23456789',
        email: 'contacto@logisticaintegral.cu',
        representante: 'Juan Pérez'
      },
      objeto: 'Servicios de transporte y logística',
      monto: '78500',
      moneda: 'MLC',
      fechaInicio: '2024-01-20',
      fechaFin: '2024-10-15',
      tiempoVigencia: '9',
      estado: 'activo',
      responsablesFirma: [
        { nombre: 'Dra. María Rodríguez', cargo: 'Directora de Logística' },
        { nombre: 'Lic. Sofía Ruiz', cargo: 'Coordinadora Financiera' }
      ],
      cuentasBancarias: [
        { banco: 'BPA', cuenta: '3210987654321098', moneda: 'USD' },
        { banco: 'BANDEC', cuenta: '9876543210123456', moneda: 'CUP' }
      ],
      documentos: [
        { id: 1, nombre: 'Contrato logística.pdf', tipo: 'contrato', fecha: '2024-01-22', size: '2.8 MB' },
        { id: 2, nombre: 'Anexo condiciones.docx', tipo: 'anexo', fecha: '2024-01-21', size: '1.5 MB' },
        { id: 3, nombre: 'Certificado fiscal.pdf', tipo: 'certificado', fecha: '2024-01-23', size: '0.9 MB' }
      ],
      suplementos: [
        { id: 'S-002', tipo: 'presupuesto', fecha: '2024-03-15', motivo: 'Aumento de presupuesto en 20%', estado: 'pendiente' }
      ],
      historial: [
        { fecha: '2024-01-18', accion: 'Aprobado por comité', usuario: 'Comité Contratación' },
        { fecha: '2024-01-22', accion: 'Contrato firmado', usuario: 'María Rodríguez' }
      ],
      diasParaVencer: 45
    },
    {
      id: 'CT-2024-004',
      codigo: 'CT004/2024',
      tipo: 'mantenimiento',
      institucion: 'UH',
      empresa: {
        nombre: 'Consultoría Empresarial',
        nit: '321654987',
        reup: 'REUP-2024-004',
        direccion: 'Plaza Central #101, Ciudad',
        telefono: '+53 43219876',
        email: 'info@consultoria.cu',
        representante: 'Laura González'
      },
      objeto: 'Consultoría en gestión administrativa',
      monto: '32000',
      moneda: 'CUP',
      fechaInicio: '2024-03-01',
      fechaFin: '2024-08-31',
      tiempoVigencia: '6',
      estado: 'por_vencer',
      responsablesFirma: [
        { nombre: 'Dr. Juan Pérez', cargo: 'Vicerrector Administrativo' }
      ],
      cuentasBancarias: [
        { banco: 'BPA', cuenta: '7890123456789012', moneda: 'USD' }
      ],
      documentos: [
        { id: 1, nombre: 'Contrato consultoría.pdf', tipo: 'contrato', fecha: '2024-02-28', size: '1.9 MB' },
        { id: 2, nombre: 'Carta licitación.pdf', tipo: 'licitacion', fecha: '2024-02-25', size: '1.2 MB' }
      ],
      suplementos: [],
      historial: [
        { fecha: '2024-02-20', accion: 'Contrato firmado', usuario: 'Juan Pérez' },
        { fecha: '2024-05-15', accion: 'Informe intermedio presentado', usuario: 'Consultoría' }
      ],
      diasParaVencer: 30
    }
  ];

  // Datos para opciones de filtros
  const opcionesEstado = [
    { value: 'todos', label: 'Todos' },
    { value: 'activo', label: 'Activo' },
    { value: 'en_revision', label: 'En Revisión' },
    { value: 'por_vencer', label: 'Por Vencer' },
    { value: 'finalizado', label: 'Finalizado' }
  ];

  const opcionesTipo = [
    { value: 'todos', label: 'Todos' },
    { value: 'compra_venta', label: 'Compra/Venta' },
    { value: 'mantenimiento', label: 'Mantenimiento/Reparación' }
  ];

  const opcionesInstitucion = [
    { value: 'todos', label: 'Todas' },
    { value: 'UH', label: 'UH' },
    { value: 'UPA-UH', label: 'UPA-UH' },
    { value: 'Fundacion-UH', label: 'Fundación-UH' }
  ];

  const opcionesMoneda = [
    { value: 'todos', label: 'Todas' },
    { value: 'CUP', label: 'CUP' },
    { value: 'USD', label: 'USD' },
    { value: 'MLC', label: 'MLC' }
  ];

  // Efecto para cargar datos iniciales
  useEffect(() => {
    const timer = setTimeout(() => {
      setContratos(contratosIniciales);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Filtrar contratos
  const filtrarContratos = () => {
    return contratos.filter(contrato => {
      const matchesSearch = 
        contrato.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contrato.empresa.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contrato.objeto.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesEstado = filtroEstado === 'todos' || contrato.estado === filtroEstado;
      const matchesTipo = filtroTipo === 'todos' || contrato.tipo === filtroTipo;
      const matchesInstitucion = filtroInstitucion === 'todos' || contrato.institucion === filtroInstitucion;
      const matchesMoneda = filtroMoneda === 'todos' || contrato.moneda === filtroMoneda;
      
      return matchesSearch && matchesEstado && matchesTipo && matchesInstitucion && matchesMoneda;
    });
  };

  const contratosFiltrados = filtrarContratos();

  // Manejar selección de contratos
  const handleSelectContrato = (id) => {
    setSelectedContratos(prev => 
      prev.includes(id) 
        ? prev.filter(contratoId => contratoId !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedContratos.length === contratosFiltrados.length) {
      setSelectedContratos([]);
    } else {
      setSelectedContratos(contratosFiltrados.map(c => c.id));
    }
  };

  // Descargar contratos seleccionados
  const handleDescargarSeleccionados = () => {
    if (selectedContratos.length === 0) {
      alert('Seleccione al menos un contrato para descargar');
      return;
    }
    
    // Simular descarga
    alert(`Descargando ${selectedContratos.length} contratos seleccionados`);
    // En una implementación real, aquí se generaría un ZIP con los documentos
  };

  // Eliminar contrato
  const handleEliminarContrato = (id) => {
    if (window.confirm('¿Está seguro de eliminar este contrato? Esta acción no se puede deshacer.')) {
      setContratos(contratos.filter(c => c.id !== id));
      setSelectedContratos(prev => prev.filter(contratoId => contratoId !== id));
      alert('Contrato eliminado exitosamente');
    }
  };

  // Subir documentos
  const handleSubirDocumentos = (contratoId) => {
    setContratoSeleccionadoUpload(contratoId);
    setShowUploadModal(true);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      const nuevosDocumentos = files.map(file => ({
        id: Date.now() + Math.random(),
        nombre: file.name,
        tipo: file.type.includes('pdf') ? 'pdf' : 
              file.type.includes('word') ? 'word' : 
              file.type.includes('excel') ? 'excel' : 'otro',
        fecha: new Date().toISOString().split('T')[0],
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      }));
      
      setDocumentos(prev => [...prev, ...nuevosDocumentos]);
      alert(`${files.length} documento(s) agregado(s) para subir`);
    }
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
    if (files.length > 0) {
      handleFileSelect({ target: { files } });
    }
  };

  const handleUploadComplete = () => {
    if (contratoSeleccionadoUpload && documentos.length > 0) {
      // Agregar documentos al contrato seleccionado
      setContratos(prev => prev.map(contrato => {
        if (contrato.id === contratoSeleccionadoUpload) {
          return {
            ...contrato,
            documentos: [...contrato.documentos, ...documentos]
          };
        }
        return contrato;
      }));
      
      alert(`${documentos.length} documento(s) subido(s) exitosamente`);
      setDocumentos([]);
      setShowUploadModal(false);
      setContratoSeleccionadoUpload(null);
    }
  };

  // Manejar nuevo contrato
  const handleNuevoContratoChange = (field, value) => {
    setNuevoContrato(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleResponsableChange = (index, field, value) => {
    const nuevosResponsables = [...nuevoContrato.responsablesFirma];
    nuevosResponsables[index] = {
      ...nuevosResponsables[index],
      [field]: value
    };
    setNuevoContrato(prev => ({
      ...prev,
      responsablesFirma: nuevosResponsables
    }));
  };

  const handleAddResponsable = () => {
    setNuevoContrato(prev => ({
      ...prev,
      responsablesFirma: [...prev.responsablesFirma, { nombre: '', cargo: '' }]
    }));
  };

  const handleRemoveResponsable = (index) => {
    if (nuevoContrato.responsablesFirma.length > 1) {
      const nuevosResponsables = nuevoContrato.responsablesFirma.filter((_, i) => i !== index);
      setNuevoContrato(prev => ({
        ...prev,
        responsablesFirma: nuevosResponsables
      }));
    }
  };

  const handleCuentaBancariaChange = (index, field, value) => {
    const nuevasCuentas = [...nuevoContrato.cuentasBancarias];
    nuevasCuentas[index] = {
      ...nuevasCuentas[index],
      [field]: value
    };
    setNuevoContrato(prev => ({
      ...prev,
      cuentasBancarias: nuevasCuentas
    }));
  };

  const handleAddCuentaBancaria = () => {
    setNuevoContrato(prev => ({
      ...prev,
      cuentasBancarias: [...prev.cuentasBancarias, { banco: '', cuenta: '', moneda: 'CUP' }]
    }));
  };

  const handleRemoveCuentaBancaria = (index) => {
    if (nuevoContrato.cuentasBancarias.length > 1) {
      const nuevasCuentas = nuevoContrato.cuentasBancarias.filter((_, i) => i !== index);
      setNuevoContrato(prev => ({
        ...prev,
        cuentasBancarias: nuevasCuentas
      }));
    }
  };

  const handleSubmitNuevoContrato = (e) => {
    e.preventDefault();
    
    // Validaciones básicas
    if (!nuevoContrato.empresa || !nuevoContrato.nit || !nuevoContrato.objeto || !nuevoContrato.monto) {
      alert('Por favor complete los campos requeridos');
      return;
    }

    const nuevoId = `CT-${new Date().getFullYear()}-${String(contratos.length + 1).padStart(3, '0')}`;
    
    const contratoCompleto = {
      id: nuevoId,
      codigo: `CT${String(contratos.length + 1).padStart(3, '0')}/${new Date().getFullYear()}`,
      ...nuevoContrato,
      estado: 'en_revision',
      documentos: [],
      suplementos: [],
      historial: [
        { fecha: new Date().toISOString().split('T')[0], accion: 'Contrato creado', usuario: 'Usuario Actual' }
      ],
      diasParaVencer: null,
      empresa: {
        nombre: nuevoContrato.empresa,
        nit: nuevoContrato.nit,
        reup: nuevoContrato.reup,
        direccion: '',
        telefono: '',
        email: '',
        representante: ''
      }
    };

    setContratos(prev => [contratoCompleto, ...prev]);
    setShowNuevoContrato(false);
    
    // Resetear formulario
    setNuevoContrato({
      tipo: 'compra_venta',
      institucion: 'UH',
      empresa: '',
      nit: '',
      reup: '',
      objeto: '',
      monto: '',
      moneda: 'CUP',
      fechaInicio: '',
      fechaFin: '',
      tiempoVigencia: '12',
      responsablesFirma: [{ nombre: '', cargo: '' }],
      cuentasBancarias: [{ banco: '', cuenta: '', moneda: 'CUP' }]
    });

    alert('Contrato creado exitosamente. Ahora puede subir los documentos correspondientes.');
  };

  // Renderizar estados
  const renderEstado = (estado) => {
    const estados = {
      activo: { texto: 'Activo', clase: 'estado-activo' },
      en_revision: { texto: 'En Revisión', clase: 'estado-revision' },
      por_vencer: { texto: 'Por Vencer', clase: 'estado-vencer' },
      finalizado: { texto: 'Finalizado', clase: 'estado-finalizado' }
    };
    
    const info = estados[estado] || { texto: 'Desconocido', clase: 'estado-desconocido' };
    return <span className={`estado-badge ${info.clase}`}>{info.texto}</span>;
  };

  if (loading) {
    return (
      <div className="contratos-loading">
        <div className="loading-spinner"></div>
        <p>Cargando contratos...</p>
      </div>
    );
  }

  return (
    <div className="contratos-container">
      {/* Header */}
      <div className="contratos-header">
        <div className="header-info">
          <h1>📄 Gestión de Contratos</h1>
          <p className="subtitle">
            {contratos.length} contratos registrados • {contratosFiltrados.length} filtrados
          </p>
        </div>
        <div className="header-actions">
          <button 
            className="btn btn-secondary"
            onClick={() => setShowNuevoContrato(true)}
          >
            <span className="btn-icon">➕</span>
            Nuevo Contrato
          </button>
          <button 
            className="btn btn-primary"
            onClick={handleDescargarSeleccionados}
            disabled={selectedContratos.length === 0}
          >
            <span className="btn-icon">📥</span>
            Descargar ({selectedContratos.length})
          </button>
        </div>
      </div>

      {/* Filtros compactos */}
      <div className="filtros-compactos">
        <div className="filtro-grupo">
          <label>🔍 Buscar</label>
          <input
            type="text"
            placeholder="ID, empresa, objeto..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="filtro-input"
          />
        </div>
        
        <div className="filtro-grupo">
          <label>Tipo</label>
          <select 
            value={filtroTipo} 
            onChange={(e) => setFiltroTipo(e.target.value)}
            className="filtro-select"
          >
            {opcionesTipo.map(opcion => (
              <option key={opcion.value} value={opcion.value}>
                {opcion.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filtro-grupo">
          <label>Estado</label>
          <select 
            value={filtroEstado} 
            onChange={(e) => setFiltroEstado(e.target.value)}
            className="filtro-select"
          >
            {opcionesEstado.map(opcion => (
              <option key={opcion.value} value={opcion.value}>
                {opcion.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filtro-grupo">
          <label>Institución</label>
          <select 
            value={filtroInstitucion} 
            onChange={(e) => setFiltroInstitucion(e.target.value)}
            className="filtro-select"
          >
            {opcionesInstitucion.map(opcion => (
              <option key={opcion.value} value={opcion.value}>
                {opcion.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filtro-grupo">
          <label>Moneda</label>
          <select 
            value={filtroMoneda} 
            onChange={(e) => setFiltroMoneda(e.target.value)}
            className="filtro-select"
          >
            {opcionesMoneda.map(opcion => (
              <option key={opcion.value} value={opcion.value}>
                {opcion.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tabla de contratos */}
      <div className="contratos-table-container">
        <div className="table-responsive">
          <table className="contratos-table">
            <thead>
              <tr>
                <th className="col-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedContratos.length === contratosFiltrados.length && contratosFiltrados.length > 0}
                    onChange={handleSelectAll}
                  />
                </th>
                <th className="col-id">ID Contrato</th>
                <th className="col-empresa">Empresa</th>
                <th className="col-objeto">Objeto</th>
                <th className="col-tipo">Tipo</th>
                <th className="col-monto">Monto</th>
                <th className="col-fecha">Fecha Fin</th>
                <th className="col-estado">Estado</th>
                <th className="col-acciones">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {contratosFiltrados.map(contrato => (
                <React.Fragment key={contrato.id}>
                  <tr className={contratoExpandido === contrato.id ? 'expanded' : ''}>
                    <td className="col-checkbox">
                      <input
                        type="checkbox"
                        checked={selectedContratos.includes(contrato.id)}
                        onChange={() => handleSelectContrato(contrato.id)}
                      />
                    </td>
                    <td className="col-id">
                      <div className="contrato-id">
                        <span className="id-code">{contrato.id}</span>
                        <span className="id-sub">{contrato.codigo}</span>
                      </div>
                    </td>
                    <td className="col-empresa">
                      <div className="empresa-info">
                        <div className="empresa-nombre">{contrato.empresa.nombre}</div>
                        <div className="empresa-numero">NIT: {contrato.empresa.nit}</div>
                      </div>
                    </td>
                    <td className="col-objeto">
                      <div className="objeto-texto">{contrato.objeto}</div>
                    </td>
                    <td className="col-tipo">
                      <span className={`tipo-badge tipo-${contrato.tipo}`}>
                        {contrato.tipo === 'compra_venta' ? 'Compra/Venta' : 'Mantenimiento'}
                      </span>
                    </td>
                    <td className="col-monto">
                      <div className="monto-info">
                        <span className="monto-valor">
                          {contrato.moneda === 'CUP' ? '₡' : contrato.moneda === 'USD' ? '$' : 'MLC'} 
                          {parseInt(contrato.monto).toLocaleString()}
                        </span>
                        <span className="monto-moneda">{contrato.moneda}</span>
                      </div>
                    </td>
                    <td className="col-fecha">
                      <div className="fecha-info">
                        <span className="fecha-texto">{contrato.fechaFin}</span>
                        {contrato.diasParaVencer && (
                          <span className={`dias-restantes ${contrato.diasParaVencer < 60 ? 'warning' : ''}`}>
                            ({contrato.diasParaVencer} días)
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="col-estado">
                      {renderEstado(contrato.estado)}
                    </td>
                    <td className="col-acciones">
                      <div className="acciones-buttons">
                        <button 
                          className="btn-action btn-view"
                          onClick={() => setContratoExpandido(contratoExpandido === contrato.id ? null : contrato.id)}
                          title="Ver detalles"
                        >
                          👁️
                        </button>
                        <button 
                          className="btn-action btn-upload"
                          onClick={() => handleSubirDocumentos(contrato.id)}
                          title="Subir documentos"
                        >
                          📤
                        </button>
                        <button 
                          className="btn-action btn-danger"
                          onClick={() => handleEliminarContrato(contrato.id)}
                          title="Eliminar"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                  
                  {/* Detalles expandidos */}
                  {contratoExpandido === contrato.id && (
                    <tr className="detalle-expandido">
                      <td colSpan="9">
                        <div className="detalle-contenido">
                          <div className="detalle-grid">
                            {/* Información básica */}
                            <div className="detalle-seccion">
                              <h4>📋 Información del Contrato</h4>
                              <div className="info-grid">
                                <div className="info-item">
                                  <span className="info-label">Institución:</span>
                                  <span className="info-value">{contrato.institucion}</span>
                                </div>
                                <div className="info-item">
                                  <span className="info-label">Vigencia:</span>
                                  <span className="info-value">{contrato.tiempoVigencia} meses</span>
                                </div>
                                <div className="info-item">
                                  <span className="info-label">Fecha Inicio:</span>
                                  <span className="info-value">{contrato.fechaInicio}</span>
                                </div>
                              </div>
                            </div>

                            {/* Responsables de firma */}
                            <div className="detalle-seccion">
                              <h4>✍️ Responsables de Firma</h4>
                              <div className="responsables-list">
                                {contrato.responsablesFirma.map((responsable, idx) => (
                                  <div key={idx} className="responsable-item">
                                    <div className="responsable-nombre">{responsable.nombre}</div>
                                    <div className="responsable-cargo">{responsable.cargo}</div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Cuentas bancarias */}
                            <div className="detalle-seccion">
                              <h4>🏦 Cuentas Bancarias</h4>
                              <div className="cuentas-list">
                                {contrato.cuentasBancarias.map((cuenta, idx) => (
                                  <div key={idx} className="cuenta-item">
                                    <div className="cuenta-banco">{cuenta.banco}</div>
                                    <div className="cuenta-numero">{cuenta.cuenta}</div>
                                    <span className="cuenta-moneda">{cuenta.moneda}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Documentos */}
                            <div className="detalle-seccion documentos-seccion">
                              <div className="seccion-header">
                                <h4>📎 Documentos ({contrato.documentos.length})</h4>
                                <button 
                                  className="btn btn-small"
                                  onClick={() => handleSubirDocumentos(contrato.id)}
                                >
                                  📤 Agregar
                                </button>
                              </div>
                              <div className="documentos-grid">
                                {contrato.documentos.map(doc => (
                                  <div key={doc.id} className="documento-item">
                                    <div className="documento-icon">
                                      {doc.tipo === 'pdf' ? '📄' : 
                                       doc.tipo === 'word' ? '📝' : 
                                       doc.tipo === 'excel' ? '📊' : '📎'}
                                    </div>
                                    <div className="documento-info">
                                      <div className="documento-nombre">{doc.nombre}</div>
                                      <div className="documento-meta">
                                        {doc.tipo} • {doc.size} • {doc.fecha}
                                      </div>
                                    </div>
                                    <button className="btn-download" title="Descargar">
                                      ⬇️
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Suplementos */}
                            <div className="detalle-seccion">
                              <h4>📄 Suplementos ({contrato.suplementos.length})</h4>
                              {contrato.suplementos.length > 0 ? (
                                <div className="suplementos-list">
                                  {contrato.suplementos.map(sup => (
                                    <div key={sup.id} className="suplemento-item">
                                      <div className="suplemento-header">
                                        <span className="suplemento-id">{sup.id}</span>
                                        <span className={`suplemento-estado estado-${sup.estado}`}>
                                          {sup.estado}
                                        </span>
                                      </div>
                                      <div className="suplemento-motivo">{sup.motivo}</div>
                                      <div className="suplemento-fecha">{sup.fecha}</div>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <p className="sin-datos">No hay suplementos registrados</p>
                              )}
                            </div>

                            {/* Historial */}
                            <div className="detalle-seccion">
                              <h4>📋 Historial</h4>
                              <div className="historial-list">
                                {contrato.historial.map((item, idx) => (
                                  <div key={idx} className="historial-item">
                                    <div className="historial-fecha">{item.fecha}</div>
                                    <div className="historial-accion">{item.accion}</div>
                                    <div className="historial-usuario">{item.usuario}</div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
          
          {contratosFiltrados.length === 0 && (
            <div className="sin-resultados">
              <div className="sin-resultados-icon">📭</div>
              <h3>No se encontraron contratos</h3>
              <p>Intenta con otros términos de búsqueda o crea un nuevo contrato</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal para nuevo contrato */}
      {showNuevoContrato && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>📄 Nuevo Contrato</h2>
              <button 
                className="btn-close"
                onClick={() => setShowNuevoContrato(false)}
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleSubmitNuevoContrato} className="nuevo-contrato-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>Tipo de Contrato *</label>
                  <select 
                    value={nuevoContrato.tipo}
                    onChange={(e) => handleNuevoContratoChange('tipo', e.target.value)}
                    required
                  >
                    <option value="compra_venta">Compra/Venta</option>
                    <option value="mantenimiento">Mantenimiento/Reparación</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Institución *</label>
                  <select 
                    value={nuevoContrato.institucion}
                    onChange={(e) => handleNuevoContratoChange('institucion', e.target.value)}
                    required
                  >
                    <option value="UH">UH</option>
                    <option value="UPA-UH">UPA-UH</option>
                    <option value="Fundacion-UH">Fundación-UH</option>
                  </select>
                </div>

                <div className="form-group full-width">
                  <label>Empresa *</label>
                  <input
                    type="text"
                    value={nuevoContrato.empresa}
                    onChange={(e) => handleNuevoContratoChange('empresa', e.target.value)}
                    placeholder="Nombre de la empresa"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>NIT *</label>
                  <input
                    type="text"
                    value={nuevoContrato.nit}
                    onChange={(e) => handleNuevoContratoChange('nit', e.target.value)}
                    placeholder="Número de identificación"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>REUP</label>
                  <input
                    type="text"
                    value={nuevoContrato.reup}
                    onChange={(e) => handleNuevoContratoChange('reup', e.target.value)}
                    placeholder="Código REUP"
                  />
                </div>

                <div className="form-group full-width">
                  <label>Objeto del Contrato *</label>
                  <textarea
                    value={nuevoContrato.objeto}
                    onChange={(e) => handleNuevoContratoChange('objeto', e.target.value)}
                    placeholder="Describa el objeto del contrato"
                    rows="3"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Monto *</label>
                  <input
                    type="number"
                    value={nuevoContrato.monto}
                    onChange={(e) => handleNuevoContratoChange('monto', e.target.value)}
                    placeholder="0.00"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Moneda *</label>
                  <select 
                    value={nuevoContrato.moneda}
                    onChange={(e) => handleNuevoContratoChange('moneda', e.target.value)}
                    required
                  >
                    <option value="CUP">CUP</option>
                    <option value="USD">USD</option>
                    <option value="MLC">MLC</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Fecha Inicio *</label>
                  <input
                    type="date"
                    value={nuevoContrato.fechaInicio}
                    onChange={(e) => handleNuevoContratoChange('fechaInicio', e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Vigencia (meses) *</label>
                  <select 
                    value={nuevoContrato.tiempoVigencia}
                    onChange={(e) => handleNuevoContratoChange('tiempoVigencia', e.target.value)}
                    required
                  >
                    <option value="6">6 meses</option>
                    <option value="12">12 meses</option>
                    <option value="24">24 meses</option>
                    <option value="36">36 meses</option>
                  </select>
                </div>
              </div>

              {/* Responsables de Firma */}
              <div className="form-section">
                <h3>✍️ Responsables de Firma</h3>
                {nuevoContrato.responsablesFirma.map((responsable, index) => (
                  <div key={index} className="responsable-row">
                    <div className="form-group">
                      <label>Nombre</label>
                      <input
                        type="text"
                        value={responsable.nombre}
                        onChange={(e) => handleResponsableChange(index, 'nombre', e.target.value)}
                        placeholder="Nombre completo"
                      />
                    </div>
                    <div className="form-group">
                      <label>Cargo</label>
                      <input
                        type="text"
                        value={responsable.cargo}
                        onChange={(e) => handleResponsableChange(index, 'cargo', e.target.value)}
                        placeholder="Cargo en la institución"
                      />
                    </div>
                    {nuevoContrato.responsablesFirma.length > 1 && (
                      <button
                        type="button"
                        className="btn-remove"
                        onClick={() => handleRemoveResponsable(index)}
                      >
                        🗑️
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleAddResponsable}
                >
                  ➕ Agregar Responsable
                </button>
              </div>

              {/* Cuentas Bancarias */}
              <div className="form-section">
                <h3>🏦 Cuentas Bancarias</h3>
                {nuevoContrato.cuentasBancarias.map((cuenta, index) => (
                  <div key={index} className="cuenta-row">
                    <div className="form-group">
                      <label>Banco</label>
                      <input
                        type="text"
                        value={cuenta.banco}
                        onChange={(e) => handleCuentaBancariaChange(index, 'banco', e.target.value)}
                        placeholder="Nombre del banco"
                      />
                    </div>
                    <div className="form-group">
                      <label>Número de Cuenta</label>
                      <input
                        type="text"
                        value={cuenta.cuenta}
                        onChange={(e) => handleCuentaBancariaChange(index, 'cuenta', e.target.value)}
                        placeholder="Número de cuenta"
                      />
                    </div>
                    <div className="form-group">
                      <label>Moneda</label>
                      <select 
                        value={cuenta.moneda}
                        onChange={(e) => handleCuentaBancariaChange(index, 'moneda', e.target.value)}
                      >
                        <option value="CUP">CUP</option>
                        <option value="USD">USD</option>
                        <option value="MLC">MLC</option>
                      </select>
                    </div>
                    {nuevoContrato.cuentasBancarias.length > 1 && (
                      <button
                        type="button"
                        className="btn-remove"
                        onClick={() => handleRemoveCuentaBancaria(index)}
                      >
                        🗑️
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleAddCuentaBancaria}
                >
                  ➕ Agregar Cuenta
                </button>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowNuevoContrato(false)}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  Crear Contrato
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal para subir documentos */}
      {showUploadModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>📤 Subir Documentos</h2>
              <button 
                className="btn-close"
                onClick={() => {
                  setShowUploadModal(false);
                  setDocumentos([]);
                }}
              >
                ✕
              </button>
            </div>
            
            <div className="upload-container">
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
                <input
                  type="file"
                  ref={fileInputRef}
                  multiple
                  onChange={handleFileSelect}
                  style={{ display: 'none' }}
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
                />
              </div>

              {documentos.length > 0 && (
                <div className="documentos-preview">
                  <h4>Documentos a subir ({documentos.length})</h4>
                  <div className="preview-list">
                    {documentos.map(doc => (
                      <div key={doc.id} className="preview-item">
                        <div className="preview-icon">
                          {doc.tipo === 'pdf' ? '📄' : 
                           doc.tipo === 'word' ? '📝' : 
                           doc.tipo === 'excel' ? '📊' : '📎'}
                        </div>
                        <div className="preview-info">
                          <div className="preview-nombre">{doc.nombre}</div>
                          <div className="preview-size">{doc.size}</div>
                        </div>
                        <button 
                          className="btn-remove"
                          onClick={() => setDocumentos(prev => prev.filter(d => d.id !== doc.id))}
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
                    setDocumentos([]);
                  }}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleUploadComplete}
                  disabled={documentos.length === 0}
                >
                  Subir Documentos
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contratos;