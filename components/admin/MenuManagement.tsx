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
  onMenuSave?: (navItems: NavItem[]) => void;
}

const MenuManagement: React.FC<MenuManagementProps> = ({ onCancel, onMenuSave }) => {
  const { saveSettings, isRefreshing, siteSettings } = useSiteSettings();
  const [navItems, setNavItems] = useState<NavItem[]>([]);
  const [hasChanges, setHasChanges] = useState(false);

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
    setHasChanges(true);
  };

  const handleSaveMenu = async () => {
    if (!hasChanges) return;
    
    try {
      const navItemsVisibility = JSON.stringify(navItems);
      console.log('=== SAVING MENU ITEMS ===');
      console.log('Nav items to save:', navItemsVisibility);
      
      // Guardar en el estado del componente padre
      if (onMenuSave) {
        onMenuSave(navItems);
      }
      
      // También guardar directamente en el backend
      await saveSettings({ navItemsVisibility });
      setHasChanges(false);
      console.log('Menu items saved successfully');
    } catch (error) {
      console.error('Error saving menu items:', error);
    }
  };

  // NOTA: El guardado automático ha sido eliminado para evitar bucles infinitos
  // Los cambios se guardarán manualmente cuando el usuario haga clic en "Guardar Cambios"


  return (
    <div className="bg-white shadow rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Gestión del Menú de Navegación</h2>
        {hasChanges && (
          <div className="flex items-center text-sm text-orange-600 bg-orange-50 px-3 py-1 rounded-full">
            <div className="w-2 h-2 bg-orange-600 rounded-full mr-2 animate-pulse"></div>
            Cambios no guardados
          </div>
        )}
      </div>
      <p className="text-gray-600 mb-6">
        Activa o desactiva las secciones que quieres que aparezcan en el menú de navegación del sitio público.
      </p>
      
      <div className="space-y-4 mb-6">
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

      {hasChanges && (
        <div className="flex justify-end">
          <button
            onClick={handleSaveMenu}
            disabled={isRefreshing}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            {isRefreshing ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Guardando...
              </>
            ) : (
              <>
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                </svg>
                Guardar Cambios
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default MenuManagement;