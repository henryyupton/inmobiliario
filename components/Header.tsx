import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useSiteSettings } from '../context/SiteSettingsContext';
import type { SiteSettings as SiteSettingsType } from '../types';

interface NavItem {
  id: string;
  name: string;
  path: string;
  visible: boolean;
}

const NavLinks: React.FC<{ navItems: NavItem[] }> = ({ navItems }) => {
  console.log('=== NAVLINKS RENDER ===');
  console.log('navItems received:', navItems);
  console.log('navItems type:', typeof navItems);
  console.log('navItems isArray:', Array.isArray(navItems));
  
  // Asegurarse de que navItems sea un array
  const safeNavItems = Array.isArray(navItems) ? navItems : [];
  
  return (
    <>
      {safeNavItems
        .filter(item => item.visible)
        .map((item, index) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) => `
              px-4 py-2 rounded-lg mx-1 transition-all duration-300 transform hover:scale-105
              ${isActive
                ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 shadow-lg'
                : 'text-white/80 hover:text-white hover:bg-white/10 backdrop-blur-sm'
              }
            `}
            style={{
              transitionDelay: `${index * 50}ms`
            }}
          >
            {item.name}
          </NavLink>
        ))}
    </>
  );
};

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { siteSettings, loading, error, refreshSettings } = useSiteSettings();
  const [navItems, setNavItems] = useState<NavItem[]>([]);
  const [displaySettings, setDisplaySettings] = useState<SiteSettingsType | null>(null);

  // Inicializar con datos por defecto del init.sql para evitar parpadeo
  useEffect(() => {
    // La base de datos SIEMPRE tiene datos gracias a init.sql
    // Cargar datos iniciales inmediatamente para evitar parpadeo
    setDisplaySettings({
      id: 1,
      primaryColor: '#2563eb',
      secondaryColor: '#1e40af',
      fontFamily: 'Inter',
      animationSpeed: '300ms',
      navItemsVisibility: '{"home": true, "properties": true, "about": true, "services": true, "blog": true, "contact": true}',
      updatedAt: new Date().toISOString()
    });
    
    // Cargar menú por defecto
    setNavItems([
      { id: 'home', name: 'Inicio', path: '/', visible: true },
      { id: 'properties', name: 'Propiedades', path: '/propiedades', visible: true },
      { id: 'about', name: 'Nosotros', path: '/nosotros', visible: true },
      { id: 'services', name: 'Servicios', path: '/servicios', visible: true },
      { id: 'blog', name: 'Blog', path: '/blog', visible: true },
      { id: 'contact', name: 'Contacto', path: '/contacto', visible: true },
    ]);

    // Actualizar con datos reales de la base de datos cuando estén disponibles
    if (siteSettings) {
      setDisplaySettings(siteSettings);
      console.log('=== UPDATING NAV ITEMS FROM CONTEXT ===');
      console.log('siteSettings from context:', JSON.stringify(siteSettings, null, 2));
      
      // Parse navItemsVisibility from JSON string
      if (siteSettings.navItemsVisibility) {
        let parsedNavItems;
        if (typeof siteSettings.navItemsVisibility === 'string') {
          try {
            parsedNavItems = JSON.parse(siteSettings.navItemsVisibility);
          } catch (error) {
            console.error('Failed to parse navItemsVisibility:', error);
          }
        } else {
          parsedNavItems = siteSettings.navItemsVisibility;
        }

        if (Array.isArray(parsedNavItems)) {
          setNavItems(parsedNavItems);
        } else {
          // Fallback to default items if parsing results in non-array
          setNavItems([
            { id: 'home', name: 'Inicio', path: '/', visible: true },
            { id: 'properties', name: 'Propiedades', path: '/propiedades', visible: true },
            { id: 'about', name: 'Nosotros', path: '/nosotros', visible: true },
            { id: 'services', name: 'Servicios', path: '/servicios', visible: true },
            { id: 'blog', name: 'Blog', path: '/blog', visible: true },
            { id: 'contact', name: 'Contacto', path: '/contacto', visible: true },
          ]);
        }
      } else {
        console.log('No navItemsVisibility found, using default items');
        // Default items if no configuration exists
        setNavItems([
          { id: 'home', name: 'Inicio', path: '/', visible: true },
          { id: 'properties', name: 'Propiedades', path: '/propiedades', visible: true },
          { id: 'about', name: 'Nosotros', path: '/nosotros', visible: true },
          { id: 'services', name: 'Servicios', path: '/servicios', visible: true },
          { id: 'blog', name: 'Blog', path: '/blog', visible: true },
          { id: 'contact', name: 'Contacto', path: '/contacto', visible: true },
        ]);
      }
    }
  }, [siteSettings]);

  return (
    <header
      className="text-white sticky top-0 z-50 transition-all duration-500"
      style={{
        background: displaySettings
          ? `linear-gradient(135deg, ${displaySettings.primaryColor} 0%, ${displaySettings.secondaryColor} 50%, #1e1b4b 100%)`
          : 'transparent',
        fontFamily: displaySettings?.fontFamily || 'Inter',
        boxShadow: displaySettings ? '0 4px 20px rgba(0, 0, 0, 0.1)' : 'none'
      }}
    >
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink
          to="/"
          className="flex items-center space-x-2 text-2xl font-bold tracking-wider transition-all duration-300 hover:scale-105"
          style={{
            fontFamily: displaySettings?.fontFamily || 'Inter',
            transitionDuration: displaySettings?.animationSpeed || '300ms'
          }}
        >
          {displaySettings?.logoUrl ? (
            <img
              src={`http://localhost:3001${displaySettings.logoUrl}?v=${new Date(displaySettings.updatedAt).getTime()}`}
              alt="Logo"
              className="h-10 w-auto rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            />
          ) : null}
        </NavLink>
        <nav className="hidden md:flex items-center space-x-1 font-medium">
          <NavLinks navItems={navItems} />
        </nav>
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none transition-all duration-300"
            style={{
              transitionDuration: siteSettings?.animationSpeed || '300ms'
            }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden absolute inset-x-0 top-full bg-gradient-to-b from-blue-900/95 via-blue-800/95 to-indigo-900/95 backdrop-blur-md shadow-2xl animate-slide-in">
          <nav className="flex flex-col items-center space-y-2 px-6 pb-6 font-medium" onClick={() => setIsOpen(false)}>
            <NavLinks navItems={navItems} />
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;