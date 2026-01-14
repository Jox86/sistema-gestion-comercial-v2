import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  PieChart, Pie, Cell, ResponsiveContainer 
} from 'recharts';
import './Dashboard.css';

// Datos simulados para el dashboard
const dashboardStats = [
  { 
    title: 'Contratos Activos', 
    value: '24', 
    change: '+12%', 
    icon: '📄', 
    color: '#4F46E5',
    subtext: 'De 150 totales'
  },
  { 
    title: 'Clientes Activos', 
    value: '42', 
    change: '+8%', 
    icon: '👥', 
    color: '#10B981',
    subtext: 'Empresas registradas'
  },
  { 
    title: 'Ingresos Mensuales', 
    value: '$125,430', 
    change: '+15%', 
    icon: '💰', 
    color: '#F59E0B',
    subtext: 'Proyección anual: $1.5M'
  },
  { 
    title: 'Contratos por Vencer', 
    value: '7', 
    change: '-3%', 
    icon: '⚠️', 
    color: '#EF4444',
    subtext: 'En los próximos 30 días'
  }
];

const contratosPorMes = [
  { mes: 'Ene', nuevos: 4, renovados: 2, vencidos: 1 },
  { mes: 'Feb', nuevos: 5, renovados: 3, vencidos: 2 },
  { mes: 'Mar', nuevos: 7, renovados: 4, vencidos: 1 },
  { mes: 'Abr', nuevos: 6, renovados: 3, vencidos: 2 },
  { mes: 'May', nuevos: 8, renovados: 5, vencidos: 3 },
  { mes: 'Jun', nuevos: 9, renovados: 6, vencidos: 2 },
];

const contratosPorEstado = [
  { name: 'Activos', value: 24, color: '#10B981' },
  { name: 'En Revisión', value: 8, color: '#F59E0B' },
  { name: 'Por Vencer', value: 7, color: '#EF4444' },
  { name: 'Finalizados', value: 15, color: '#6B7280' },
];

const contratosRecientes = [
  { 
    id: 'CT-2024-001', 
    empresa: 'Tech Solutions SA', 
    monto: '$45,000', 
    inicio: '2024-01-15', 
    fin: '2024-12-31', 
    estado: 'Activo',
    responsable: 'Ana García'
  },
  { 
    id: 'CT-2024-002', 
    empresa: 'Construcciones Modernas', 
    monto: '$120,000', 
    inicio: '2024-02-01', 
    fin: '2024-11-30', 
    estado: 'En Revisión',
    responsable: 'Carlos López'
  },
  { 
    id: 'CT-2024-003', 
    empresa: 'Logística Integral', 
    monto: '$78,500', 
    inicio: '2024-01-20', 
    fin: '2024-10-15', 
    estado: 'Activo',
    responsable: 'María Rodríguez'
  },
  { 
    id: 'CT-2024-004', 
    empresa: 'Consultoría Empresarial', 
    monto: '$32,000', 
    inicio: '2024-03-01', 
    fin: '2024-08-31', 
    estado: 'Por Vencer',
    responsable: 'Juan Pérez'
  },
];

const notificaciones = [
  { id: 1, tipo: 'vencimiento', mensaje: 'Contrato CT-2023-045 vence en 15 días', fecha: '2024-03-15', empresa: 'Servicios Generales SA', icon: '⏰' },
  { id: 2, tipo: 'renovacion', mensaje: 'Renovación pendiente de firma', fecha: '2024-03-14', empresa: 'Distribuciones Rápidas', icon: '📝' },
  { id: 3, tipo: 'documento', mensaje: 'Falta documentación para CT-2024-002', fecha: '2024-03-13', empresa: 'Construcciones Modernas', icon: '📄' },
  { id: 4, tipo: 'aprobacion', mensaje: 'Dictamen jurídico aprobado', fecha: '2024-03-12', empresa: 'Tech Solutions SA', icon: '✅' },
];

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('6m');
  const [stats] = useState(dashboardStats);

  useEffect(() => {
    // Simular carga de datos
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handlePeriodChange = (period) => {
    setSelectedPeriod(period);
    // Aquí normalmente harías una llamada API para cambiar los datos
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Cargando dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Dashboard 📊</h1>
          <p className="dashboard-subtitle">Resumen de gestión comercial</p>
        </div>
        <div className="dashboard-actions">
          <select 
            className="period-select"
            value={selectedPeriod}
            onChange={(e) => handlePeriodChange(e.target.value)}
          >
            <option value="1m">Último mes</option>
            <option value="3m">Últimos 3 meses</option>
            <option value="6m">Últimos 6 meses</option>
            <option value="1y">Último año</option>
          </select>
          <button className="btn-refresh">
            🔄 Actualizar
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="stat-header">
              <div className="stat-icon" style={{ backgroundColor: `${stat.color}20` }}>
                <span style={{ color: stat.color, fontSize: '24px' }}>{stat.icon}</span>
              </div>
              <span className={`stat-change ${stat.change.startsWith('+') ? 'positive' : 'negative'}`}>
                {stat.change}
              </span>
            </div>
            <div className="stat-content">
              <h3 className="stat-value">{stat.value}</h3>
              <p className="stat-title">{stat.title}</p>
              <p className="stat-subtext">{stat.subtext}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        {/* Gráfico de barras */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Contratos por Mes</h3>
            <span className="chart-subtitle">Evolución mensual</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={contratosPorMes}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="mes" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip />
              <Legend />
              <Bar dataKey="nuevos" fill="#4F46E5" name="Nuevos" radius={[4, 4, 0, 0]} />
              <Bar dataKey="renovados" fill="#10B981" name="Renovados" radius={[4, 4, 0, 0]} />
              <Bar dataKey="vencidos" fill="#EF4444" name="Vencidos" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico de pastel */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Estado de Contratos</h3>
            <span className="chart-subtitle">Distribución actual</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={contratosPorEstado}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {contratosPorEstado.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value} contratos`, 'Cantidad']} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tabla y Notificaciones */}
      <div className="content-section">
        {/* Contratos Recientes */}
        <div className="content-card">
          <div className="content-header">
            <h3>Contratos Recientes</h3>
            <button className="btn-view-all">Ver todos →</button>
          </div>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID Contrato</th>
                  <th>Empresa</th>
                  <th>Monto</th>
                  <th>Período</th>
                  <th>Estado</th>
                  <th>Responsable</th>
                </tr>
              </thead>
              <tbody>
                {contratosRecientes.map((contrato) => (
                  <tr key={contrato.id}>
                    <td>
                      <div className="contract-id">
                        📄 {contrato.id}
                      </div>
                    </td>
                    <td className="font-semibold">{contrato.empresa}</td>
                    <td className="text-blue-600 font-semibold">{contrato.monto}</td>
                    <td>
                      <div className="date-range">
                        📅 {contrato.inicio} - {contrato.fin}
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge status-${contrato.estado.toLowerCase().replace(' ', '-')}`}>
                        {contrato.estado}
                      </span>
                    </td>
                    <td>{contrato.responsable}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Notificaciones */}
        <div className="content-card">
          <div className="content-header">
            <h3>Notificaciones Recientes</h3>
            <span className="notification-count">{notificaciones.length} nuevas</span>
          </div>
          <div className="notifications-list">
            {notificaciones.map((notif) => (
              <div key={notif.id} className="notification-item">
                <div className={`notification-icon notification-${notif.tipo}`}>
                  <span style={{ fontSize: '20px' }}>{notif.icon}</span>
                </div>
                <div className="notification-content">
                  <p className="notification-message">{notif.mensaje}</p>
                  <div className="notification-meta">
                    <span className="notification-company">{notif.empresa}</span>
                    <span className="notification-date">{notif.fecha}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h3>Acciones Rápidas</h3>
        <div className="actions-grid">
          <button className="action-btn">
            📄 Nuevo Contrato
          </button>
          <button className="action-btn">
            👥 Agregar Empresa
          </button>
          <button className="action-btn">
            📊 Generar Reporte
          </button>
          <button className="action-btn">
            📅 Calendario
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;