import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/auth/AuthContext';
import './MainLayout.css';

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications] = useState(3);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState('Dashboard');
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, user } = useAuth();

  // Mapeo de rutas a nombres de página
  const pageTitles = {
    '/dashboard': 'Dashboard',
    '/contratos': 'Contratos',
    '/files': 'Archivos',
    '/reportes': 'Reportes',
    '/configuraciones': 'Configuraciones',
    '/perfil': 'Perfil'
  };

  // Actualizar página actual cuando cambia la ruta
  useEffect(() => {
    const path = location.pathname;
    const pageName = pageTitles[path] || 'Dashboard';
    setCurrentPage(pageName);
  }, [location]);

  const menuSections = [
    {
      title: 'Principal',
      items: [
        { 
          path: '/dashboard', 
          label: 'Dashboard', 
          icon: '📊',
          badge: null
        },
        { 
          path: '/contratos', 
          label: 'Contratos', 
          icon: '📄',
          badge: '12'
        },
        { 
          path: '/files', 
          label: 'Archivos', 
          icon: '📁',
          badge: null
        },
        { 
          path: '/reportes', 
          label: 'Reportes', 
          icon: '📈',
          badge: '3'
        }
      ]
    },
    {
      title: 'Configuración',
      items: [
        { 
          path: '/configuraciones', 
          label: 'Configuraciones', 
          icon: '⚙️',
          badge: null
        },
        { 
          path: '/perfil', 
          label: 'Mi Perfil', 
          icon: '👤',
          badge: null
        }
      ]
    }
  ];

  const handleNavigation = (path, e) => {
    e.preventDefault();
    navigate(path);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      alert(`Buscando: ${searchQuery}`);
      // Aquí iría la lógica real de búsqueda
    }
  };

  const handleQuickAction = (action) => {
    switch(action) {
      case 'nuevo':
        navigate('/contratos');
        break;
      case 'exportar':
        alert('Exportando datos...');
        break;
      default:
        break;
    }
  };

  const currentUser = user || {
    name: 'Carlos Rodríguez',
    role: 'Administrador',
    avatar: 'CR',
    email: 'admin@empresa.com'
  };

  return (
    <div className="main-layout">
      {/* ========== SIDEBAR MODERNO ========== */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        {/* Header del Sidebar */}
        <div className="sidebar-header">
          <div className="app-logo">
            <div className="logo-icon">🏢</div>
            {sidebarOpen && (
              <div className="logo-text">
                <span className="primary">Gestión Comercial</span>
                <span className="secondary">Sistema Integral</span>
              </div>
            )}
          </div>
          <button 
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label={sidebarOpen ? "Contraer menú" : "Expandir menú"}
          >
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>

        {/* Navegación */}
        <div className="sidebar-nav">
          {menuSections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="nav-section">
              {sidebarOpen && section.title && (
                <div className="nav-section-title">{section.title}</div>
              )}
              
              {section.items.map((item, itemIndex) => {
                const isActive = location.pathname === item.path;
                return (
                  <a
                    key={itemIndex}
                    href={item.path}
                    className={`nav-item ${isActive ? 'active' : ''}`}
                    onClick={(e) => handleNavigation(item.path, e)}
                  >
                    <div className="nav-icon">
                      {item.icon}
                    </div>
                    {sidebarOpen && (
                      <>
                        <span className="nav-label">{item.label}</span>
                        {item.badge && (
                          <span className="nav-badge">{item.badge}</span>
                        )}
                      </>
                    )}
                    {!sidebarOpen && (
                      <div className="tooltip">
                        {item.label}
                        {item.badge && ` (${item.badge})`}
                      </div>
                    )}
                  </a>
                );
              })}
            </div>
          ))}
        </div>

        {/* Footer del Sidebar */}
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">
              {currentUser.avatar || currentUser.name.charAt(0)}
            </div>
            {sidebarOpen && (
              <div className="user-details">
                <div className="user-name">{currentUser.name}</div>
                <div className="user-role">{currentUser.role}</div>
              </div>
            )}
          </div>
          
          <button 
            className="btn-logout" 
            onClick={logout}
            aria-label="Cerrar sesión"
          >
            <span>🚪</span>
            {sidebarOpen && <span>Cerrar Sesión</span>}
          </button>
        </div>
      </aside>

      {/* ========== CONTENIDO PRINCIPAL ========== */}
      <main className="main-content">
        {/* ========== NAVBAR MODERNO ========== */}
        <header className="main-header">
          <div className="header-left">
            {/* Breadcrumb */}
            <div className="breadcrumb">
              <span>Inicio</span>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-current">{currentPage}</span>
            </div>
            
            {/* Barra de búsqueda */}
            <form className="header-search" onSubmit={handleSearch}>
              <input
                type="text"
                className="search-input"
                placeholder="Buscar contratos, empresas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <span className="search-icon">🔍</span>
            </form>
          </div>

          <div className="header-right">
            {/* Botones de acción rápida */}
            <div className="quick-actions">
              <button 
                className="btn-action"
                onClick={() => handleQuickAction('nuevo')}
              >
                <span>+</span>
                {window.innerWidth > 768 && <span>Nuevo Contrato</span>}
              </button>
              <button 
                className="btn-action secondary"
                onClick={() => handleQuickAction('exportar')}
              >
                <span>📥</span>
                {window.innerWidth > 768 && <span>Exportar</span>}
              </button>
            </div>

            {/* Notificaciones */}
            <div className="notifications-dropdown">
              <button className="btn-notifications" aria-label="Notificaciones">
                🔔
                {notifications > 0 && (
                  <span className="notification-badge">{notifications}</span>
                )}
              </button>
            </div>

            {/* Ayuda */}
            <button className="btn-help" aria-label="Ayuda">
              ❓
            </button>
          </div>
        </header>

        {/* Área de contenido */}
        <div className="content-area">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;