import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard/Dashboard';
import Contratos from './pages/Contratos/Contratos';
import Configuraciones from './pages/Configuraciones/Configuraciones';
import Files from './pages/Files/Files';
import Reportes from './pages/Reportes/Reportes';
import Perfil from './pages/Perfil/Perfil';
import Login from './components/auth/Login';
import MainLayout from './layouts/main/MainLayout';
import AuthLayout from './layouts/auth/AuthLayout';
import { AuthProvider } from './context/auth/AuthContext';
import { ContratosProvider } from './context/contratos/ContratosContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import './App.css';

// Datos simulados de usuario
const mockUser = {
  id: 1,
  name: 'Carlos Rodríguez',
  email: 'admin@empresa.com',
  role: 'admin',
  avatar: 'CR',
  department: 'Comercial',
  permissions: ['dashboard', 'contratos', 'files', 'reportes', 'configuraciones', 'perfil'],
  lastLogin: new Date().toISOString()
};

// Funciones de utilidad para manejar autenticación
const authService = {
  // Credenciales válidas
  validCredentials: {
    email: 'admin@empresa.com',
    password: '123456'
  },

  // Verificar credenciales
  verifyCredentials: (email, password) => {
    return email === authService.validCredentials.email && 
           password === authService.validCredentials.password;
  },

  // Obtener token
  getToken: () => {
    return localStorage.getItem('authToken');
  },

  // Establecer token
  setToken: (token) => {
    localStorage.setItem('authToken', token);
    // También guardar la fecha de expiración (24 horas)
    const expiration = new Date();
    expiration.setHours(expiration.getHours() + 24);
    localStorage.setItem('authTokenExpiration', expiration.toISOString());
  },

  // Remover token
  removeToken: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('authTokenExpiration');
    localStorage.removeItem('userData');
  },

  // Verificar si el token es válido
  isTokenValid: () => {
    const token = authService.getToken();
    if (!token) return false;

    const expiration = localStorage.getItem('authTokenExpiration');
    if (!expiration) return false;

    return new Date() < new Date(expiration);
  },

  // Guardar datos del usuario
  saveUserData: (user) => {
    localStorage.setItem('userData', JSON.stringify(user));
  },

  // Obtener datos del usuario
  getUserData: () => {
    const userData = localStorage.getItem('userData');
    return userData ? JSON.parse(userData) : null;
  },

  // Simular llamada API de login
  login: async (email, password) => {
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 800));

    if (authService.verifyCredentials(email, password)) {
      const token = 'mock-jwt-token-' + Date.now();
      authService.setToken(token);
      authService.saveUserData(mockUser);
      
      return {
        success: true,
        user: mockUser,
        token: token
      };
    } else {
      throw new Error('Credenciales incorrectas');
    }
  },

  // Logout
  logout: () => {
    authService.removeToken();
  }
};

// Componente principal de la aplicación
function AppContent() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Verificar autenticación al cargar
    checkAuth();
  }, []);

  const checkAuth = () => {
    setLoading(true);
    
    // Simular verificación de token
    setTimeout(() => {
      if (authService.isTokenValid()) {
        const userData = authService.getUserData() || mockUser;
        setIsAuthenticated(true);
        setUser(userData);
      } else {
        // Si el token no es válido, limpiar todo
        authService.removeToken();
        setIsAuthenticated(false);
        setUser(null);
      }
      setLoading(false);
    }, 500);
  };

  const handleLogin = async (credentials) => {
    try {
      const result = await authService.login(credentials.email, credentials.password);
      
      if (result.success) {
        setIsAuthenticated(true);
        setUser(result.user);
        navigate('/dashboard');
      }
      
      return result;
    } catch (error) {
      // Mostrar diferentes mensajes de error según el caso
      if (credentials.email === '' || credentials.password === '') {
        throw new Error('Por favor complete todos los campos');
      } else if (credentials.email !== authService.validCredentials.email) {
        throw new Error('El correo electrónico no es válido');
      } else if (credentials.password !== authService.validCredentials.password) {
        throw new Error('La contraseña es incorrecta');
      } else {
        throw new Error('Credenciales incorrectas. Use: admin@empresa.com / 123456');
      }
    }
  };

  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    setUser(null);
    navigate('/login');
  };

  const authValue = {
    user,
    isAuthenticated,
    login: handleLogin,
    logout: handleLogout,
    checkAuth
  };

  if (loading) {
    return (
      <div className="app-loading">
        <div className="loading-container">
          <div className="loading-spinner-large"></div>
          <p>Inicializando sistema...</p>
          <p className="loading-subtext">Sistema de Gestión Comercial</p>
        </div>
      </div>
    );
  }

  return (
    <AuthProvider value={authValue}>
      <ContratosProvider>
        <Routes>
          {/* Ruta de login (pública) */}
          <Route path="/login" element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <AuthLayout>
                <Login onLogin={handleLogin} />
              </AuthLayout>
            )
          } />

          {/* Rutas protegidas */}
          <Route path="/" element={
            <ProtectedRoute>
              <MainLayout onLogout={handleLogout} user={user} />
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="contratos" element={<Contratos />} />
            <Route path="files" element={<Files />} />
            <Route path="reportes" element={<Reportes />} />
            <Route path="configuraciones" element={<Configuraciones />} />
            <Route path="perfil" element={<Perfil user={user} />} />
          </Route>

          {/* Ruta para páginas no encontradas */}
          <Route path="*" element={
            isAuthenticated ? 
              <Navigate to="/dashboard" replace /> : 
              <Navigate to="/login" replace />
          } />
        </Routes>
      </ContratosProvider>
    </AuthProvider>
  );
}

// Componente App principal
function App() {
  return (
    <Router>
      <div className="app">
        <AppContent />
      </div>
    </Router>
  );
}

export default App;