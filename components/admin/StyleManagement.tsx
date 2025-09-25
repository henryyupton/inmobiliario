import React, { useState, useEffect } from 'react';
import { useSiteSettings } from '../../context/SiteSettingsContext';

interface StyleSettings {
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  fontSize: string;
  buttonRadius: string;
  animationSpeed: string;
}

interface StyleManagementProps {
  onCancel: () => void;
}

const fontOptions = [
  { value: 'Inter', label: 'Inter - Moderna y limpia' },
  { value: 'Roboto', label: 'Roboto - Amigable y legible' },
  { value: 'Open Sans', label: 'Open Sans - Profesional' },
  { value: 'Lato', label: 'Lato - Minimalista' },
  { value: 'Montserrat', label: 'Montserrat - Elegante' },
  { value: 'Poppins', label: 'Poppins - Geométrica' },
];

const StyleManagement: React.FC<StyleManagementProps> = ({ onCancel }) => {
  const { saveSettings, isRefreshing } = useSiteSettings();
  const [styles, setStyles] = useState<StyleSettings>({
    primaryColor: '#2563eb',
    secondaryColor: '#64748b',
    fontFamily: 'Inter',
    fontSize: '16px',
    buttonRadius: '0.375rem',
    animationSpeed: '300ms',
  });

  const [previewStyles, setPreviewStyles] = useState<React.CSSProperties>({});

  useEffect(() => {
    // Actualizar los estilos de vista previa cuando cambian los estilos
    setPreviewStyles({
      '--primary-color': styles.primaryColor,
      '--secondary-color': styles.secondaryColor,
      '--font-family': styles.fontFamily,
      '--font-size': styles.fontSize,
      '--button-radius': styles.buttonRadius,
      '--animation-speed': styles.animationSpeed,
    } as React.CSSProperties);
  }, [styles]);

  const handleStyleChange = (field: keyof StyleSettings, value: string) => {
    setStyles(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    try {
      console.log('=== STYLE SETTINGS SAVE ===');
      console.log('Styles data:', JSON.stringify(styles, null, 2));
      
      // Guardar directamente en la API usando el contexto
      await saveSettings(styles);
    } catch (error) {
      console.error('Error saving style settings:', error);
      alert('Error al guardar la configuración de estilos');
    }
  };

  const handleReset = () => {
    setStyles({
      primaryColor: '#2563eb',
      secondaryColor: '#64748b',
      fontFamily: 'Inter',
      fontSize: '16px',
      buttonRadius: '0.375rem',
      animationSpeed: '300ms',
    });
  };

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Personalización de Estilos</h2>
      <p className="text-gray-600 mb-6">
        Personaliza los colores, fuentes y efectos visuales de tu sitio web.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Controles de estilos */}
        <div className="space-y-6">
          {/* Color primario */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Color Primario
            </label>
            <div className="flex items-center space-x-3">
              <input
                type="color"
                value={styles.primaryColor}
                onChange={(e) => handleStyleChange('primaryColor', e.target.value)}
                className="w-12 h-12 border border-gray-300 rounded cursor-pointer"
              />
              <input
                type="text"
                value={styles.primaryColor}
                onChange={(e) => handleStyleChange('primaryColor', e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                placeholder="#2563eb"
              />
            </div>
          </div>

          {/* Color secundario */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Color Secundario
            </label>
            <div className="flex items-center space-x-3">
              <input
                type="color"
                value={styles.secondaryColor}
                onChange={(e) => handleStyleChange('secondaryColor', e.target.value)}
                className="w-12 h-12 border border-gray-300 rounded cursor-pointer"
              />
              <input
                type="text"
                value={styles.secondaryColor}
                onChange={(e) => handleStyleChange('secondaryColor', e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                placeholder="#64748b"
              />
            </div>
          </div>

          {/* Fuente */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fuente Principal
            </label>
            <select
              value={styles.fontFamily}
              onChange={(e) => handleStyleChange('fontFamily', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {fontOptions.map((font) => (
                <option key={font.value} value={font.value}>
                  {font.label}
                </option>
              ))}
            </select>
          </div>

          {/* Tamaño de fuente */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tamaño de Fuente Base
            </label>
            <select
              value={styles.fontSize}
              onChange={(e) => handleStyleChange('fontSize', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="14px">Pequeño (14px)</option>
              <option value="16px">Mediano (16px)</option>
              <option value="18px">Grande (18px)</option>
              <option value="20px">Muy Grande (20px)</option>
            </select>
          </div>

          {/* Radio de botones */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Radio de Botones
            </label>
            <select
              value={styles.buttonRadius}
              onChange={(e) => handleStyleChange('buttonRadius', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="0.25rem">Cuadrado (0.25rem)</option>
              <option value="0.375rem">Redondeado (0.375rem)</option>
              <option value="0.5rem">Muy Redondeado (0.5rem)</option>
              <option value="9999px">Elíptico (9999px)</option>
            </select>
          </div>

          {/* Velocidad de animación */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Velocidad de Animación
            </label>
            <select
              value={styles.animationSpeed}
              onChange={(e) => handleStyleChange('animationSpeed', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="150ms">Rápida (150ms)</option>
              <option value="300ms">Normal (300ms)</option>
              <option value="500ms">Lenta (500ms)</option>
              <option value="700ms">Muy Lenta (700ms)</option>
            </select>
          </div>

          {/* Botones de acción */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={handleReset}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Restablecer
            </button>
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
              {isRefreshing ? 'Guardando...' : 'Guardar Estilos'}
            </button>
          </div>
        </div>

        {/* Vista previa */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900">Vista Previa</h3>
          <div 
            className="p-6 border border-gray-200 rounded-lg bg-gray-50"
            style={previewStyles}
          >
            <div className="space-y-4">
              <h4 
                className="text-2xl font-bold"
                style={{ 
                  color: 'var(--primary-color)',
                  fontFamily: 'var(--font-family)',
                  fontSize: 'calc(var(--font-size) * 1.5)'
                }}
              >
                Título de Ejemplo
              </h4>
              
              <p 
                className="text-gray-700"
                style={{ 
                  fontFamily: 'var(--font-family)',
                  fontSize: 'var(--font-size)'
                }}
              >
                Este es un párrafo de ejemplo con el estilo de fuente seleccionado. 
                Puedes ver cómo se verá el contenido en tu sitio web.
              </p>

              <div className="flex space-x-3">
                <button
                  className="px-4 py-2 text-white rounded-md transition-all duration-300"
                  style={{
                    backgroundColor: 'var(--primary-color)',
                    borderRadius: 'var(--button-radius)',
                    transitionDuration: 'var(--animation-speed)'
                  }}
                >
                  Botón Primario
                </button>
                
                <button
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md transition-all duration-300"
                  style={{
                    color: 'var(--secondary-color)',
                    borderColor: 'var(--secondary-color)',
                    borderRadius: 'var(--button-radius)',
                    transitionDuration: 'var(--animation-speed)'
                  }}
                >
                  Botón Secundario
                </button>
              </div>

              <div className="w-full h-2 rounded-full overflow-hidden">
                <div 
                  className="h-full transition-all duration-300"
                  style={{
                    backgroundColor: 'var(--primary-color)',
                    width: '75%',
                    transitionDuration: 'var(--animation-speed)'
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StyleManagement;