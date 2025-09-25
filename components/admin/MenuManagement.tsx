import React, { useState, useEffect } from 'react';
import { useSiteSettings } from '../../context/SiteSettingsContext';

interface NavItem {
  id: string;
  name: string;
  path: string;
  visible: boolean;
}

interface MenuManagementProps {
  onCancel: () => void;
}

const MenuManagement: React.FC<MenuManagementProps> = ({ onCancel }) => {
  const { saveSettings, isRefreshing, siteSettings } = useSiteSettings();
  const [navItems, setNavItems] = useState<NavItem[]>([]);

  // Cargar datos iniciales del contexto
  useEffect(() => {
    if (siteSettings?.navItemsVisibility) {
      let parsedNavItems;
      if (typeof siteSettings.navItemsVisibility === 'string') {
        try {
          parsedNavItems = JSON.parse(siteSettings.navItemsVisibility);
        } catch (error) {
          console.error('Error parsing navItemsVisibility:', error);
        }
      } else {
        parsedNavItems = siteSettings.navItemsVisibility;
      }

      if (Array.isArray(parsedNavItems) && parsedNavItems.length > 0) {
        setNavItems(parsedNavItems);
        return;
      }
    }
    
    // Si no hay datos en el contexto, usar valores por defecto
    const defaultNavItems: NavItem[] = [
      { id: 'home', name: 'Inicio', path: '/', visible: true },
      { id: 'properties', name: 'Propiedades', path: '/propiedades', visible: true },
      { id: 'about', name: 'Nosotros', path: '/nosotros', visible: true },
      { id: 'services', name: 'Servicios', path: '/servicios', visible: true },
      { id: 'blog', name: 'Blog', path: '/blog', visible: true },
      { id: 'contact', name: 'Contacto', path: '/contacto', visible: true },
    ];
    setNavItems(defaultNavItems);
  }, [siteSettings?.navItemsVisibility]);

  const handleToggleVisibility = (id: string) => {
    setNavItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, visible: !item.visible } : item
      )
    );
  };

  const handleSave = async () => {
    try {
      console.log('=== MENU SETTINGS SAVE ===');
      console.log('Nav items data:', JSON.stringify(navItems, null, 2));
      
      // Guardar directamente en la API usando el contexto
      await saveSettings({ navItemsVisibility: JSON.stringify(navItems) });
    } catch (error) {
      console.error('Error saving menu settings:', error);
      alert('Error al guardar la configuración del menú');
    }
  };

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Gestión del Menú de Navegación</h2>
      <p className="text-gray-600 mb-6">
        Activa o desactiva las secciones que quieres que aparezcan en el menú de navegación del sitio público.
      </p>
      
      <div className="space-y-4">
        {navItems.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${item.visible ? 'bg-green-500' : 'bg-gray-300'}`}></div>
              <div>
                <h3 className="font-medium text-gray-900">{item.name}</h3>
                <p className="text-sm text-gray-500">Ruta: {item.path}</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={item.visible}
                onChange={() => handleToggleVisibility(item.id)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-end space-x-3">
        <button
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Cancelar
        </button>
        <button
          onClick={handleSave}
          disabled={isRefreshing}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
        >
          {isRefreshing ? 'Guardando...' : 'Guardar Cambios'}
        </button>
      </div>
    </div>
  );
};

export default MenuManagement;