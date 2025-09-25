import React, { useState, useEffect } from 'react';
import FileUpload from './FileUpload';
import { useSiteSettings } from '../../context/SiteSettingsContext';

interface HomePageSettings {
  homeTitle?: string;
  homeSubtitle?: string;
  homeBackgroundUrl?: string;
  homeMainImageUrl?: string;
  homeWelcomeText?: string;
  homeFeatures?: string[];
  homeCallToAction?: {
    title: string;
    description: string;
    buttonText: string;
    buttonUrl: string;
  };
}

interface HomePageManagementProps {
  onCancel: () => void;
}

const HomePageManagement: React.FC<HomePageManagementProps> = ({ onCancel }) => {
  const { saveSettings, isRefreshing, siteSettings, refreshSettings } = useSiteSettings();
  const [settings, setSettings] = useState<HomePageSettings>({
    homeTitle: '',
    homeSubtitle: '',
    homeBackgroundUrl: '',
    homeMainImageUrl: '',
    homeWelcomeText: '',
    homeFeatures: [],
    homeCallToAction: {
      title: '',
      description: '',
      buttonText: '',
      buttonUrl: ''
    }
  });

  const [backgroundPreview, setBackgroundPreview] = useState<string>('');
  const [mainImagePreview, setMainImagePreview] = useState<string>('');

  // Cargar datos iniciales del contexto
  useEffect(() => {
    if (siteSettings) {
      // DEBUG: Log para depurar el tipo y valor de homeFeatures
      console.log('=== DEBUG: HomePageManagement useEffect ===');
      console.log('Raw homeFeatures:', {
        type: typeof siteSettings.homeFeatures,
        value: siteSettings.homeFeatures,
        isArray: Array.isArray(siteSettings.homeFeatures)
      });
      
      let processedHomeFeatures;
      if (Array.isArray(siteSettings.homeFeatures)) {
        processedHomeFeatures = siteSettings.homeFeatures;
        console.log('Usando homeFeatures como array directamente');
      } else if (siteSettings.homeFeatures) {
        try {
          processedHomeFeatures = JSON.parse(siteSettings.homeFeatures);
          console.log('HomeFeatures parseado exitosamente:', processedHomeFeatures);
        } catch (parseError) {
          console.error('Error al parsear homeFeatures:', parseError);
          console.log('Usando valor por defecto');
          processedHomeFeatures = ['', '', ''];
        }
      } else {
        processedHomeFeatures = ['', '', ''];
        console.log('Usando valor por defecto (homeFeatures es null/undefined)');
      }
      
      // Verificar que el resultado sea un array
      if (!Array.isArray(processedHomeFeatures)) {
        console.error('ERROR: processedHomeFeatures no es un array:', processedHomeFeatures);
        processedHomeFeatures = ['', '', ''];
      }
      
      console.log('homeFeatures final:', processedHomeFeatures);
      
      setSettings({
        homeTitle: siteSettings.homeTitle || '',
        homeSubtitle: siteSettings.homeSubtitle || '',
        homeBackgroundUrl: siteSettings.homeBackgroundUrl || '',
        homeMainImageUrl: siteSettings.homeMainImageUrl || '',
        homeWelcomeText: siteSettings.homeWelcomeText || '',
        homeFeatures: processedHomeFeatures,
        homeCallToAction: typeof siteSettings.homeCallToAction === 'string' ? JSON.parse(siteSettings.homeCallToAction) : siteSettings.homeCallToAction || {
          title: '',
          description: '',
          buttonText: '',
          buttonUrl: ''
        }
      });
      
      // Establecer vistas previas
      if (siteSettings.homeBackgroundUrl) {
        // Ensure preview URL is absolute for display
        setBackgroundPreview(siteSettings.homeBackgroundUrl.startsWith('/')
          ? `http://localhost:3001${siteSettings.homeBackgroundUrl}`
          : siteSettings.homeBackgroundUrl
        );
      }
      if (siteSettings.homeMainImageUrl) {
        // Ensure preview URL is absolute for display
        setMainImagePreview(siteSettings.homeMainImageUrl.startsWith('/')
          ? `http://localhost:3001${siteSettings.homeMainImageUrl}`
          : siteSettings.homeMainImageUrl
        );
      }
    }
  }, [siteSettings]);

  const handleInputChange = (field: keyof HomePageSettings, value: string | string[]) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleCallToActionChange = (field: keyof HomePageSettings['homeCallToAction'], value: string) => {
    setSettings(prev => ({
      ...prev,
      homeCallToAction: {
        ...prev.homeCallToAction!,
        [field]: value
      }
    }));
  };

  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...(settings.homeFeatures || [])];
    newFeatures[index] = value;
    handleInputChange('homeFeatures', newFeatures);
  };

  const addFeature = () => {
    handleInputChange('homeFeatures', [...(settings.homeFeatures || []), '']);
  };

  const removeFeature = (index: number) => {
    const newFeatures = [...(settings.homeFeatures || [])];
    newFeatures.splice(index, 1);
    handleInputChange('homeFeatures', newFeatures);
  };

  const handleSave = async () => {
    try {
      console.log('=== HOME PAGE SETTINGS SAVE ===');
      console.log('Settings data:', JSON.stringify(settings, null, 2));
      
      // Convertir arrays y objetos a JSON strings para guardar en la API
      const dataToSave = {
        ...settings,
        homeFeatures: Array.isArray(settings.homeFeatures) ? JSON.stringify(settings.homeFeatures) : '[]',
        homeCallToAction: typeof settings.homeCallToAction === 'object' ? JSON.stringify(settings.homeCallToAction) : '{}'
      };
      
      // Guardar directamente en la API usando el contexto
      await saveSettings(dataToSave);
    } catch (error) {
      console.error('Error saving home page settings:', error);
      alert('Error al guardar la configuración de la página de inicio');
    }
  };

  const handleBackgroundUrlChange = (url: string) => {
    handleInputChange('homeBackgroundUrl', url);
    if (url) {
      setBackgroundPreview(url);
    } else {
      setBackgroundPreview('');
    }
  };

  const handleMainImageUrlChange = (url: string) => {
    handleInputChange('homeMainImageUrl', url);
    if (url) {
      setMainImagePreview(url);
    } else {
      setMainImagePreview('');
    }
  };

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Gestión de Página de Inicio</h2>
      <p className="text-gray-600 mb-6">
        Personaliza el contenido y diseño de tu página de inicio.
      </p>

      <div className="space-y-6">
        {/* Título y Subtítulo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Título Principal
            </label>
            <input
              type="text"
              value={settings.homeTitle || ''}
              onChange={(e) => handleInputChange('homeTitle', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Bienvenidos a Kaluconstruye"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subtítulo
            </label>
            <input
              type="text"
              value={settings.homeSubtitle || ''}
              onChange={(e) => handleInputChange('homeSubtitle', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Tu inmobiliaria de confianza"
            />
          </div>
        </div>

        {/* Texto de Bienvenida */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Texto de Bienvenida
          </label>
          <textarea
            value={settings.homeWelcomeText || ''}
            onChange={(e) => handleInputChange('homeWelcomeText', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Un breve mensaje de bienvenida para tus visitantes..."
          />
        </div>

        {/* Imagen de Fondo */}
        <div>
          <FileUpload
            label="Imagen de Fondo de la Página de Inicio"
            currentUrl={settings.homeBackgroundUrl || ''}
            onFileSelect={(file, url) => {
              if (url) {
                handleInputChange('homeBackgroundUrl', url);
                setBackgroundPreview(`http://localhost:3001${url}`);
              }
            }}
            accept="image/*,video/*"
          />
        </div>

        {/* Imagen Principal */}
        <div>
          <FileUpload
            label="Imagen Principal de la Página de Inicio"
            currentUrl={settings.homeMainImageUrl || ''}
            onFileSelect={(file, url) => {
              if (url) {
                handleInputChange('homeMainImageUrl', url);
                setMainImagePreview(`http://localhost:3001${url}`);
              }
            }}
            accept="image/*,video/*"
          />
        </div>

        {/* Características */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Características Principales
            </label>
            <button
              type="button"
              onClick={addFeature}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              + Agregar característica
            </button>
          </div>
          <div className="space-y-2">
            {Array.isArray(settings.homeFeatures) ? (
              settings.homeFeatures.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={feature}
                    onChange={(e) => handleFeatureChange(index, e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder={`Característica ${index + 1}`}
                  />
                  {settings.homeFeatures!.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeFeature(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))
            ) : (
              <div className="text-red-500 text-sm">
                ERROR: homeFeatures no es un array. Tipo: {typeof settings.homeFeatures}
              </div>
            )}
          </div>
        </div>

        {/* Llamada a la Acción */}
        <div className="border-t pt-4">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Llamada a la Acción</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Título del CTA
              </label>
              <input
                type="text"
                value={settings.homeCallToAction?.title || ''}
                onChange={(e) => handleCallToActionChange('title', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Encuentra tu propiedad ideal"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Texto del Botón
              </label>
              <input
                type="text"
                value={settings.homeCallToAction?.buttonText || ''}
                onChange={(e) => handleCallToActionChange('buttonText', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ver Propiedades"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descripción del CTA
              </label>
              <input
                type="text"
                value={settings.homeCallToAction?.description || ''}
                onChange={(e) => handleCallToActionChange('description', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Explora nuestras propiedades disponibles"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL del Botón
              </label>
              <input
                type="text"
                value={settings.homeCallToAction?.buttonUrl || ''}
                onChange={(e) => handleCallToActionChange('buttonUrl', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="/propiedades"
              />
            </div>
          </div>
        </div>

        {/* Vista Previa */}
        <div className="border-t pt-4">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Vista Previa</h3>
          <div className="bg-gray-100 rounded-lg p-6">
            <div 
              className="w-full h-48 rounded-lg mb-4 flex items-center justify-center text-white"
              style={{ 
                backgroundImage: settings.homeBackgroundUrl ? `url(${backgroundPreview})` : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              {settings.homeMainImageUrl && (
                <img 
                  src={mainImagePreview} 
                  alt="Principal" 
                  className="max-h-32 max-w-full object-contain"
                />
              )}
            </div>
            <div className="text-center">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {settings.homeTitle || 'Título de la Página'}
              </h1>
              <p className="text-xl text-gray-600 mb-4">
                {settings.homeSubtitle || 'Subtítulo de la Página'}
              </p>
              <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                {settings.homeWelcomeText || 'Texto de bienvenida de ejemplo...'}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {Array.isArray(settings.homeFeatures) ? (
                  settings.homeFeatures.slice(0, 3).map((feature, index) => (
                    <div key={index} className="bg-white p-4 rounded-lg shadow">
                      <h3 className="font-semibold text-gray-900">{feature || `Característica ${index + 1}`}</h3>
                    </div>
                  ))
                ) : (
                  <div className="col-span-3 text-red-500 text-sm text-center">
                    ERROR: homeFeatures no es un array en la vista previa
                  </div>
                )}
              </div>
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                {settings.homeCallToAction?.buttonText || 'Botón de Acción'}
              </button>
            </div>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex justify-end space-x-3 pt-4">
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
            {isRefreshing ? 'Guardando...' : 'Guardar Configuración'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePageManagement;