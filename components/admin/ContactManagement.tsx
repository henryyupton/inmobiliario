import React, { useState, useEffect } from 'react';
import { useSiteSettings } from '../../context/SiteSettingsContext';

interface ContactSettings {
  contactEmail?: string;
  phone?: string;
  address?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  contactWebhookUrl?: string;
  contactFormFields?: string[];
  contactFormTitle?: string;
  contactFormSubtitle?: string;
  contactFormSuccessMessage?: string;
  contactFormErrorMessage?: string;
}

interface ContactManagementProps {
  onCancel?: () => void;
}

const ContactManagement: React.FC<ContactManagementProps> = ({ onCancel }) => {
  const { siteSettings, saveSettings, isRefreshing, loading, error } = useSiteSettings();
  const [settings, setSettings] = useState<ContactSettings>({
    contactEmail: '',
    phone: '',
    address: '',
    facebookUrl: '',
    instagramUrl: '',
    linkedinUrl: '',
    contactWebhookUrl: '',
    contactFormFields: ['nombre', 'email', 'mensaje'],
    contactFormTitle: 'Contáctanos',
    contactFormSubtitle: 'Estamos aquí para ayudarte',
    contactFormSuccessMessage: '¡Gracias por tu mensaje! Te contactaremos pronto.',
    contactFormErrorMessage: 'Hubo un error al enviar tu mensaje. Por favor, intenta de nuevo.'
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (siteSettings) {
      let processedContactFormFields;
      if (Array.isArray(siteSettings.contactFormFields)) {
        processedContactFormFields = siteSettings.contactFormFields;
      } else if (siteSettings.contactFormFields && typeof siteSettings.contactFormFields === 'string') {
        try {
          processedContactFormFields = JSON.parse(siteSettings.contactFormFields);
        } catch (parseError) {
          console.error('Error al parsear contactFormFields:', parseError);
          processedContactFormFields = ['nombre', 'email', 'mensaje'];
        }
      } else {
        processedContactFormFields = ['nombre', 'email', 'mensaje'];
      }

      if (!Array.isArray(processedContactFormFields)) {
        processedContactFormFields = ['nombre', 'email', 'mensaje'];
      }

      setSettings({
        contactEmail: siteSettings.contactEmail || '',
        phone: siteSettings.phone || '',
        address: siteSettings.address || '',
        facebookUrl: siteSettings.facebookUrl || '',
        instagramUrl: siteSettings.instagramUrl || '',
        linkedinUrl: siteSettings.linkedinUrl || '',
        contactWebhookUrl: siteSettings.contactWebhookUrl || '',
        contactFormFields: processedContactFormFields,
        contactFormTitle: siteSettings.contactFormTitle || 'Contáctanos',
        contactFormSubtitle: siteSettings.contactFormSubtitle || 'Estamos aquí para ayudarte',
        contactFormSuccessMessage: siteSettings.contactFormSuccessMessage || '¡Gracias por tu mensaje! Te contactaremos pronto.',
        contactFormErrorMessage: siteSettings.contactFormErrorMessage || 'Hubo un error al enviar tu mensaje. Por favor, intenta de nuevo.'
      });
    }
  }, [siteSettings]);

  const handleInputChange = (field: keyof ContactSettings, value: string | string[]) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleFormFieldsChange = (index: number, value: string) => {
    const newFields = [...(settings.contactFormFields || [])];
    newFields[index] = value;
    handleInputChange('contactFormFields', newFields);
  };

  const addFormField = () => {
    handleInputChange('contactFormFields', [...(settings.contactFormFields || []), '']);
  };

  const removeFormField = (index: number) => {
    const newFields = [...(settings.contactFormFields || [])];
    newFields.splice(index, 1);
    handleInputChange('contactFormFields', newFields);
  };

  const handleSave = async () => {
    setSuccess('');
    try {
      await saveSettings({
        ...settings,
        contactFormFields: JSON.stringify(settings.contactFormFields)
      });
      setSuccess('Configuración de contacto actualizada exitosamente!');
    } catch (error) {
      console.error('Error saving contact settings:', error);
    }
  };

  const handleCancel = () => {
    if (onCancel) onCancel();
  };

  return (
    <div className="bg-white shadow rounded-lg p-6">
      {error && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}
      
      {success && (
        <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
          {success}
        </div>
      )}
      
      <h2 className="text-xl font-semibold mb-4">Gestión de Página de Contacto</h2>
      <p className="text-gray-600 mb-6">
        Personaliza la información de contacto y el formulario de contacto.
      </p>

      <div className="space-y-6">
        {/* Información de Contacto */}
        <div className="border-b pb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Información de Contacto</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email de Contacto *
              </label>
              <input
                type="email"
                value={settings.contactEmail || ''}
                onChange={(e) => handleInputChange('contactEmail', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="contacto@kaluconstruye.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Teléfono *
              </label>
              <input
                type="tel"
                value={settings.phone || ''}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="+51 999 999 999"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dirección
              </label>
              <input
                type="text"
                value={settings.address || ''}
                onChange={(e) => handleInputChange('address', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Av. Principal 123, Lima, Perú"
              />
            </div>
          </div>
        </div>

        {/* Redes Sociales */}
        <div className="border-b pb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Redes Sociales</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Facebook
              </label>
              <input
                type="url"
                value={settings.facebookUrl || ''}
                onChange={(e) => handleInputChange('facebookUrl', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://facebook.com/kaluconstruye"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Instagram
              </label>
              <input
                type="url"
                value={settings.instagramUrl || ''}
                onChange={(e) => handleInputChange('instagramUrl', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://instagram.com/kaluconstruye"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                LinkedIn
              </label>
              <input
                type="url"
                value={settings.linkedinUrl || ''}
                onChange={(e) => handleInputChange('linkedinUrl', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://linkedin.com/company/kaluconstruye"
              />
            </div>
          </div>
        </div>

        {/* Webhook de Contacto */}
        <div className="border-b pb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Configuración de Webhook</h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              URL del Webhook
            </label>
            <input
              type="url"
              value={settings.contactWebhookUrl || ''}
              onChange={(e) => handleInputChange('contactWebhookUrl', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://hooks.slack.com/services/..."
            />
            <p className="mt-1 text-sm text-gray-500">
              URL donde se enviarán los datos del formulario de contacto.
            </p>
          </div>
        </div>

        {/* Configuración del Formulario */}
        <div className="border-b pb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Configuración del Formulario</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Título del Formulario
                </label>
                <input
                  type="text"
                  value={settings.contactFormTitle || ''}
                  onChange={(e) => handleInputChange('contactFormTitle', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Contáctanos"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subtítulo del Formulario
                </label>
                <input
                  type="text"
                  value={settings.contactFormSubtitle || ''}
                  onChange={(e) => handleInputChange('contactFormSubtitle', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Estamos aquí para ayudarte"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Campos del Formulario
                </label>
                <button
                  type="button"
                  onClick={addFormField}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  + Agregar campo
                </button>
              </div>
              <div className="space-y-2">
                {Array.isArray(settings.contactFormFields) ? (
                  settings.contactFormFields.map((field, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={field}
                        onChange={(e) => handleFormFieldsChange(index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder={`Campo ${index + 1}`}
                      />
                      {settings.contactFormFields!.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeFormField(index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-red-500 text-sm">
                    ERROR: contactFormFields no es un array. Tipo: {typeof settings.contactFormFields}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mensajes del Formulario */}
        <div className="border-b pb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Mensajes del Formulario</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mensaje de Éxito
              </label>
              <textarea
                value={settings.contactFormSuccessMessage || ''}
                onChange={(e) => handleInputChange('contactFormSuccessMessage', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="¡Gracias por tu mensaje! Te contactaremos pronto."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mensaje de Error
              </label>
              <textarea
                value={settings.contactFormErrorMessage || ''}
                onChange={(e) => handleInputChange('contactFormErrorMessage', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Hubo un error al enviar tu mensaje. Por favor, intenta de nuevo."
              />
            </div>
          </div>
        </div>

        {/* Vista Previa del Formulario */}
        <div className="border-b pt-4">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Vista Previa del Formulario</h3>
          <div className="bg-gray-100 rounded-lg p-6">
            <div className="max-w-md mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
                {settings.contactFormTitle || 'Contáctanos'}
              </h2>
              <p className="text-gray-600 mb-6 text-center">
                {settings.contactFormSubtitle || 'Estamos aquí para ayudarte'}
              </p>
              
              <form className="space-y-4">
                {Array.isArray(settings.contactFormFields) ? (
                  settings.contactFormFields.map((field, index) => (
                    <div key={index}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {field.charAt(0).toUpperCase() + field.slice(1)}
                      </label>
                      <input
                        type={field === 'email' ? 'email' : 'text'}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder={`Ingresa tu ${field}`}
                      />
                    </div>
                  ))
                ) : (
                  <div className="text-red-500 text-sm">
                    ERROR en vista previa: contactFormFields no es un array
                  </div>
                )}
                
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Enviar Mensaje
                </button>
              </form>
              
              <div className="mt-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-md text-sm">
                {settings.contactFormSuccessMessage || '¡Gracias por tu mensaje! Te contactaremos pronto.'}
              </div>
            </div>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex justify-end space-x-3 pt-4">
          <button
            onClick={handleCancel}
            disabled={loading || isRefreshing}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            disabled={loading || isRefreshing}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isRefreshing ? 'Guardando...' : 'Guardar Configuración'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactManagement;
