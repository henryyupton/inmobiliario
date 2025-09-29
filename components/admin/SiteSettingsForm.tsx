import React, { useState, useEffect } from 'react';
import { useSiteSettings } from '../../context/SiteSettingsContext';
import { useNavigate } from 'react-router-dom';
import { SiteSettings } from '../../types';
import MenuManagement from './MenuManagement';
import StyleManagement from './StyleManagement';
import HomePageManagement from './HomePageManagement';
import FileUpload from './FileUpload';

const SiteSettingsForm: React.FC = () => {
  const navigate = useNavigate();
  const { siteSettings, refreshSettings, saveSettings, isRefreshing } = useSiteSettings();
  const [settings, setSettings] = useState<Partial<SiteSettings>>({
    logoUrl: '',
    primaryColor: '#000000',
    contactEmail: '',
    phone: '',
    address: '',
    facebookUrl: '',
    instagramUrl: '',
    linkedinUrl: '',
    navItemsVisibility: '',
    homeWelcomeText: '',
    homeFeatures: '[]',
    homeCallToAction: '{}',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [hasChanges, setHasChanges] = useState(false);

  // Cargar datos del contexto cuando el componente se monta
  useEffect(() => {
    if (siteSettings && !settings.id) {
      console.log('=== CARGANDO CONFIGURACIÓN DESDE CONTEXTO ===');
      console.log('Site settings from context:', JSON.stringify(siteSettings, null, 2));
      setSettings(siteSettings);
    }
  }, [siteSettings, settings.id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setSettings((prev) => ({ ...prev, [name]: value }));
    setHasChanges(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: keyof SiteSettings) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadError('');

    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const imageUrl = await response.text(); // Assuming the backend returns the URL as plain text
        setSettings((prev) => ({ ...prev, [fieldName]: imageUrl }));
      } else {
        const errorText = await response.text();
        setUploadError(errorText || 'Image upload failed');
      }
    } catch (error) {
      setUploadError('Failed to connect to upload server');
    } finally {
      setUploading(false);
    }
  };

  const handleMenuSave = (navItems: any[]) => {
    console.log('=== MENU SAVE HANDLER ===');
    console.log('Nav items received:', JSON.stringify(navItems, null, 2));
    const navItemsVisibility = JSON.stringify(navItems);
    console.log('Nav items visibility string:', navItemsVisibility);
    setSettings(prev => ({ ...prev, navItemsVisibility }));
    setHasChanges(false); // Resetear estado de cambios después de guardar
  };

  // Función para guardar todos los cambios (completamente manual, sin actualizaciones automáticas)
  const handleSaveAll = async () => {
    setError('');
    setSuccess('');

    try {
      console.log('=== SAVING ALL SETTINGS ===');
      console.log('Settings data:', JSON.stringify(settings, null, 2));
      
      // Verificar específicamente que los colores estén presentes
      console.log('=== COLORS TO SAVE ===');
      console.log('Primary color:', settings.primaryColor);
      console.log('Secondary color:', settings.secondaryColor);
      
      const savedData = await saveSettings(settings);
      console.log('Settings saved successfully:', savedData);
      setSuccess('All settings updated successfully!');
      setHasChanges(false);
      
      // NO actualizar el estado local para evitar bucles
      // El usuario debe refrescar manualmente para ver los cambios actualizados
    } catch (error) {
      console.error('Error saving all settings:', error);
      setError('Failed to save all settings');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Mejorado */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Configuración del Sitio</h2>
        <p className="text-gray-600">Personaliza todos los aspectos de tu sitio web</p>
      </div>

      {/* Mensajes de estado */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 animate-shake">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm text-red-700">{error}</p>
          </div>
        </div>
      )}
      {success && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 animate-fade-in-up">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm text-green-700">{success}</p>
          </div>
        </div>
      )}
      {uploadError && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 animate-shake">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm text-red-700">{uploadError}</p>
          </div>
        </div>
      )}

      {/* Secciones de Configuración */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Menu Management Section */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-800">Gestión de Menú</h3>
          </div>
          <MenuManagement
            onCancel={() => {}}
            onMenuSave={handleMenuSave}
          />
        </div>

        {/* Style Management Section */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-800">Estilos y Diseño</h3>
          </div>
          <StyleManagement
            onStyleChange={(field, value) => {
              console.log('=== UPDATING SETTINGS STATE ===');
              console.log(`Field: ${field}, Value: ${value}`);
              setSettings(prev => ({ ...prev, [field]: value }));
            }}
            onCancel={() => {}}
          />
        </div>

        {/* Home Page Management Section */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-800">Página Principal</h3>
          </div>
          <HomePageManagement
            onCancel={() => {}}
          />
        </div>

        {/* Configuración Básica */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center mr-3">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-800">Configuración Básica</h3>
          </div>
          <p className="text-gray-600 mb-6">
            Configura la información básica de tu sitio web.
          </p>
          
          <div className="space-y-4">
            <div className="md:col-span-2">
              <FileUpload
                label="Logo del Sitio"
                currentUrl={settings.logoUrl || ''}
                onFileSelect={(file, url) => {
                  if (url) {
                    setSettings(prev => ({ ...prev, logoUrl: url }));
                  }
                }}
                accept="image/*"
                maxSize={2}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div>
                <label htmlFor="contactEmail" className="block text-sm font-medium text-gray-700 mb-2">Email de Contacto</label>
                <input
                  type="email"
                  id="contactEmail"
                  name="contactEmail"
                  value={settings.contactEmail || ''}
                  onChange={handleChange}
                  placeholder="contacto@kaluconstruye.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900 transition-colors hover:bg-gray-100"
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  value={settings.phone || ''}
                  onChange={handleChange}
                  placeholder="+52 123 456 7890"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900 transition-colors hover:bg-gray-100"
                />
              </div>
              
              <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">Dirección</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={settings.address || ''}
                  onChange={handleChange}
                  placeholder="Calle Principal #123, Ciudad"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900 transition-colors hover:bg-gray-100"
                />
              </div>
              
              <div>
                <label htmlFor="facebookUrl" className="block text-sm font-medium text-gray-700 mb-2">URL de Facebook</label>
                <input
                  type="text"
                  id="facebookUrl"
                  name="facebookUrl"
                  value={settings.facebookUrl || ''}
                  onChange={handleChange}
                  placeholder="https://facebook.com/kaluconstruye"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900 transition-colors hover:bg-gray-100"
                />
              </div>
              
              <div>
                <label htmlFor="instagramUrl" className="block text-sm font-medium text-gray-700 mb-2">URL de Instagram</label>
                <input
                  type="text"
                  id="instagramUrl"
                  name="instagramUrl"
                  value={settings.instagramUrl || ''}
                  onChange={handleChange}
                  placeholder="https://instagram.com/kaluconstruye"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900 transition-colors hover:bg-gray-100"
                />
              </div>
              
              <div>
                <label htmlFor="linkedinUrl" className="block text-sm font-medium text-gray-700 mb-2">URL de LinkedIn</label>
                <input
                  type="text"
                  id="linkedinUrl"
                  name="linkedinUrl"
                  value={settings.linkedinUrl || ''}
                  onChange={handleChange}
                  placeholder="https://linkedin.com/company/kaluconstruye"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900 transition-colors hover:bg-gray-100"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Botones de acción */}
      <div className="flex justify-between items-center pt-6 border-t border-gray-200">
        <div className="flex space-x-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transform transition-all duration-300 hover:scale-105"
          >
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Retroceder
            </div>
          </button>
          <button
            type="button"
            onClick={refreshSettings}
            disabled={isRefreshing}
            className="px-6 py-3 border border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transform transition-all duration-300 hover:scale-105"
          >
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refrescar Datos
            </div>
          </button>
        </div>
        <button
          type="button"
          onClick={handleSaveAll}
          disabled={isRefreshing}
          className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 transform transition-all duration-300 hover:scale-105"
        >
          {isRefreshing ? (
            <div className="flex items-center">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Guardando todo...
            </div>
          ) : (
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
              </svg>
              Guardar Todo
            </div>
          )}
        </button>
      </div>
    </div>
  );
};

export default SiteSettingsForm;