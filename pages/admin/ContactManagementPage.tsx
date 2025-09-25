import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ContactManagement from '../../components/admin/ContactManagement';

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

const ContactManagementPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar autenticación
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    setLoading(false);
  }, [navigate]);

  const handleSaveSettings = async (settings: Partial<ContactSettings>) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('http://localhost:3001/api/content/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(settings)
      });

      if (response.ok) {
        alert('Configuración de contacto actualizada exitosamente');
        // Recargar para ver los cambios
        window.location.reload();
      } else {
        const error = await response.json();
        alert(`Error al actualizar la configuración: ${error.message}`);
      }
    } catch (error) {
      console.error('Error saving contact settings:', error);
      alert('Error al actualizar la configuración');
    }
  };

  const handleCancel = () => {
    // Volver al dashboard
    navigate('/admin/dashboard');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Botón de regreso */}
        <div className="mb-6">
          <button
            onClick={handleCancel}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
            </svg>
            Volver al Dashboard
          </button>
        </div>

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Página de Contacto</h1>
          <p className="text-gray-600 mt-2">
            Personaliza la información de contacto y la configuración del formulario.
          </p>
        </div>

        <ContactManagement
          onSave={handleSaveSettings}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
};

export default ContactManagementPage;