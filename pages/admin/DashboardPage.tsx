import React, { lazy, Suspense } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// Carga diferida de componentes para evitar problemas de require
const SiteSettingsForm = lazy(() => import('../../components/admin/SiteSettingsForm'));
const PrivacyPolicyForm = lazy(() => import('../../components/admin/PrivacyPolicyForm'));
const AboutPageForm = lazy(() => import('../../components/admin/AboutPageForm'));
const TeamManagement = lazy(() => import('../../components/admin/TeamManagement'));
const PropertyList = lazy(() => import('../../components/admin/PropertyList'));

const DashboardPage: React.FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const renderContent = () => {
    // Redirigir a las páginas separadas para las secciones complejas
    if (location.pathname === '/admin/blog') {
      return null; // La redirección se maneja en el ruteo principal
    }
    if (location.pathname === '/admin/contact') {
      return null; // La redirección se maneja en el ruteo principal
    }
    
    // Mantener el contenido inline para las secciones simples
    if (location.pathname === '/admin/settings') {
      return (
        <Suspense fallback={<div className="text-center py-8">Cargando...</div>}>
          <SiteSettingsForm />
        </Suspense>
      );
    }
    if (location.pathname === '/admin/privacy-policy') {
      return (
        <Suspense fallback={<div className="text-center py-8">Cargando...</div>}>
          <PrivacyPolicyForm />
        </Suspense>
      );
    }
    if (location.pathname === '/admin/about-us') {
      return (
        <Suspense fallback={<div className="text-center py-8">Cargando...</div>}>
          <AboutPageForm />
        </Suspense>
      );
    }
    if (location.pathname === '/admin/team') {
      return (
        <Suspense fallback={<div className="text-center py-8">Cargando...</div>}>
          <TeamManagement />
        </Suspense>
      );
    }
    
    // Por defecto mostrar propiedades
    return (
      <Suspense fallback={<div className="text-center py-8">Cargando...</div>}>
        <PropertyList />
      </Suspense>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      {/* Admin Header Mejorado */}
      <header className="bg-gradient-to-r from-blue-800 via-indigo-800 to-purple-800 shadow-2xl relative overflow-hidden">
        {/* Patrones decorativos */}
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 via-blue-400 to-purple-400 opacity-50"></div>
        <div className="absolute top-4 left-0 w-full h-0.5 bg-gradient-to-r from-yellow-400 via-blue-400 to-purple-400 opacity-30"></div>
        
        {/* Partículas decorativas */}
        <div className="absolute inset-0">
          <div className="absolute top-8 left-8 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
          <div className="absolute top-16 right-12 w-1 h-1 bg-blue-400 rounded-full animate-pulse"></div>
          <div className="absolute bottom-8 left-16 w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse"></div>
        </div>
        
        <div className="container mx-auto px-6 py-6 flex justify-between items-center relative z-10">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
              <p className="text-blue-200 text-sm">Panel de Control - Kaluconstruye</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="px-6 py-3 font-semibold text-white bg-gradient-to-r from-red-600 to-pink-600 rounded-lg hover:from-red-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transform transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
          >
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Logout</span>
            </div>
          </button>
        </div>
      </header>

      {/* Main Content Mejorado */}
      <main className="container mx-auto px-6 py-8">
        {/* Tarjeta de Bienvenida Mejorada */}
        <div className="bg-gradient-to-r from-white via-blue-50 to-indigo-50 p-8 rounded-2xl shadow-xl mb-8 border border-blue-100 animate-fade-in-up">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">¡Bienvenido, Admin!</h2>
              <p className="text-gray-600 leading-relaxed">
                Este es tu centro de control central para gestionar todos los aspectos de tu sitio web. Desde aquí, puedes gestionar propiedades, artículos del blog y otro contenido esencial del sitio.
              </p>
            </div>
            <div className="hidden md:block">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center animate-pulse">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>
          
          {/* Navegación Mejorada */}
          <nav className="mt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link
                to="/admin/dashboard"
                className={`group relative overflow-hidden p-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                  location.pathname === '/admin/dashboard'
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-blue-50 border border-gray-200'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    location.pathname === '/admin/dashboard'
                      ? 'bg-white/20'
                      : 'bg-blue-100 text-blue-600'
                  }`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Propiedades</h3>
                    <p className="text-sm opacity-75">Gestionar propiedades</p>
                  </div>
                </div>
                <div className={`absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${
                  location.pathname === '/admin/dashboard' ? 'opacity-20' : ''
                }`}></div>
              </Link>

              <Link
                to="/admin/settings"
                className={`group relative overflow-hidden p-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                  location.pathname === '/admin/settings'
                    ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-green-50 border border-gray-200'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    location.pathname === '/admin/settings'
                      ? 'bg-white/20'
                      : 'bg-green-100 text-green-600'
                  }`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Configuración</h3>
                    <p className="text-sm opacity-75">Ajustes del sitio</p>
                  </div>
                </div>
                <div className={`absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${
                  location.pathname === '/admin/settings' ? 'opacity-20' : ''
                }`}></div>
              </Link>

              <Link
                to="/admin/privacy-policy"
                className={`group relative overflow-hidden p-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                  location.pathname === '/admin/privacy-policy'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-purple-50 border border-gray-200'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    location.pathname === '/admin/privacy-policy'
                      ? 'bg-white/20'
                      : 'bg-purple-100 text-purple-600'
                  }`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Privacidad</h3>
                    <p className="text-sm opacity-75">Política de privacidad</p>
                  </div>
                </div>
                <div className={`absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${
                  location.pathname === '/admin/privacy-policy' ? 'opacity-20' : ''
                }`}></div>
              </Link>

              <Link
                to="/admin/about-us"
                className={`group relative overflow-hidden p-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                  location.pathname === '/admin/about-us'
                    ? 'bg-gradient-to-r from-yellow-600 to-orange-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-yellow-50 border border-gray-200'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    location.pathname === '/admin/about-us'
                      ? 'bg-white/20'
                      : 'bg-yellow-100 text-yellow-600'
                  }`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Nosotros</h3>
                    <p className="text-sm opacity-75">Sobre nosotros</p>
                  </div>
                </div>
                <div className={`absolute inset-0 bg-gradient-to-r from-yellow-600 to-orange-600 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${
                  location.pathname === '/admin/about-us' ? 'opacity-20' : ''
                }`}></div>
              </Link>

              <Link
                to="/admin/team"
                className={`group relative overflow-hidden p-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                  location.pathname === '/admin/team'
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-indigo-50 border border-gray-200'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    location.pathname === '/admin/team'
                      ? 'bg-white/20'
                      : 'bg-indigo-100 text-indigo-600'
                  }`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Equipo</h3>
                    <p className="text-sm opacity-75">Gestión de equipo</p>
                  </div>
                </div>
                <div className={`absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${
                  location.pathname === '/admin/team' ? 'opacity-20' : ''
                }`}></div>
              </Link>

              <Link
                to="/admin/blog"
                className={`group relative overflow-hidden p-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                  location.pathname === '/admin/blog'
                    ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-pink-50 border border-gray-200'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    location.pathname === '/admin/blog'
                      ? 'bg-white/20'
                      : 'bg-pink-100 text-pink-600'
                  }`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Blog</h3>
                    <p className="text-sm opacity-75">Gestión de blog</p>
                  </div>
                </div>
                <div className={`absolute inset-0 bg-gradient-to-r from-pink-600 to-rose-600 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${
                  location.pathname === '/admin/blog' ? 'opacity-20' : ''
                }`}></div>
              </Link>

              <Link
                to="/admin/contact"
                className={`group relative overflow-hidden p-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                  location.pathname === '/admin/contact'
                    ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-teal-50 border border-gray-200'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    location.pathname === '/admin/contact'
                      ? 'bg-white/20'
                      : 'bg-teal-100 text-teal-600'
                  }`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Contacto</h3>
                    <p className="text-sm opacity-75">Gestión de contacto</p>
                  </div>
                </div>
                <div className={`absolute inset-0 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${
                  location.pathname === '/admin/contact' ? 'opacity-20' : ''
                }`}></div>
              </Link>
            </div>
          </nav>
        </div>
        
        {/* Contenido Principal Mejorado */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;