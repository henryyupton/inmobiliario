import React, { useState, useEffect } from 'react';

// Make TypeScript aware of the confetti function from the CDN script
declare function confetti(options?: any): void;

interface ContactSettings {
  contactEmail?: string;
  phone?: string;
  address?: string;
  contactWebhookUrl?: string;
  contactFormFields?: string[];
  contactFormTitle?: string;
  contactFormSubtitle?: string;
  contactFormSuccessMessage?: string;
  contactFormErrorMessage?: string;
}

const ContactPage: React.FC = () => {
  const [settings, setSettings] = useState<ContactSettings>({});
  const [formState, setFormState] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Cargar configuración de contacto desde la API
    const fetchSettings = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/content/settings');
        
        if (response.ok) {
          const data = await response.json();
          
          // Parsear contactFormFields si es un string JSON
          let contactFormFields: string[] = [];
          if (data.contactFormFields) {
            if (Array.isArray(data.contactFormFields)) {
              contactFormFields = data.contactFormFields;
            } else {
              try {
                contactFormFields = JSON.parse(data.contactFormFields);
              } catch (e) {
                contactFormFields = ['nombre', 'email', 'mensaje'];
              }
            }
          }
          
          const settingsData: ContactSettings = {
            contactEmail: data.contactEmail,
            phone: data.phone,
            address: data.address,
            contactWebhookUrl: data.contactWebhookUrl,
            contactFormFields,
            contactFormTitle: data.contactFormTitle,
            contactFormSubtitle: data.contactFormSubtitle,
            contactFormSuccessMessage: data.contactFormSuccessMessage,
            contactFormErrorMessage: data.contactFormErrorMessage
          };
          
          setSettings(settingsData);
          
          // Inicializar el estado del formulario con los campos configurados
          const initialState: Record<string, string> = {};
          contactFormFields.forEach(field => {
            initialState[field] = '';
          });
          setFormState(initialState);
        }
      } catch (error) {
        console.error('Failed to fetch contact settings:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchSettings();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const isFieldRequired = (fieldName: string): boolean => {
    const optionalFields = ['phone', 'prueba', 'opcional'];
    return !optionalFields.includes(fieldName);
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Usar el webhook configurado en el admin o el default
      const webhookUrl = settings.contactWebhookUrl || 'https://webhook.xpert-development.com/webhook/paginakalu';
      
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      setSubmitted(true);
      if (typeof confetti === 'function') {
        confetti({
          particleCount: 150,
          spread: 90,
          origin: { y: 0.6 }
        });
      }

    } catch (error) {
      console.error('Failed to submit form:', error);
      alert(settings.contactFormErrorMessage || 'Hubo un error al enviar tu mensaje. Por favor, inténtalo de nuevo más tarde.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-800 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando información de contacto...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
      {/* Hero Section Mejorado */}
      <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 py-20 text-center relative overflow-hidden">
        {/* Fondo con patrón sutil */}
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-transparent bg-clip-text">
              {settings.contactFormTitle || 'Contáctanos'}
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            {settings.contactFormSubtitle || 'Estamos listos para escucharte. Hablemos de tu próximo proyecto.'}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Formulario de Contacto Mejorado */}
          <div className="animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-float transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Envíanos un Mensaje</h2>
                <p className="text-gray-600 mt-2">Te responderemos a la brevedad</p>
              </div>

              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl h-full transition-all duration-500 animate-scale-in">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-green-800 mb-4">¡Gracias por tu mensaje!</h3>
                  <p className="text-green-700 text-lg leading-relaxed">
                    {settings.contactFormSuccessMessage || 'Nos pondremos en contacto contigo a la brevedad para ayudarte con tu proyecto.'}
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-full hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {settings.contactFormFields?.map((field, index) => (
                    <div key={index} className={field === 'mensaje' ? 'mb-6' : 'mb-6'}>
                      <label htmlFor={field} className="block text-sm font-medium text-gray-700 mb-2">
                        {field.charAt(0).toUpperCase() + field.slice(1)}
                        {field !== 'phone' && field !== 'mensaje' && <span className="text-red-500 ml-1">*</span>}
                      </label>
                      {field === 'mensaje' ? (
                        <textarea
                          name={field}
                          id={field}
                          rows={5}
                          required={isFieldRequired(field)}
                          value={formState[field] || ''}
                          onChange={handleChange}
                          className="w-full p-4 bg-white border-2 border-gray-200 text-gray-900 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-300"
                          placeholder={`Escribe tu ${field} aquí...`}
                        />
                      ) : (
                        <input
                          type={field === 'email' ? 'email' : 'text'}
                          name={field}
                          id={field}
                          required={field !== 'phone'}
                          value={formState[field] || ''}
                          onChange={handleChange}
                          className="w-full p-4 bg-white border-2 border-gray-200 text-gray-900 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-300"
                          placeholder={`Ingresa tu ${field}`}
                        />
                      )}
                    </div>
                  ))}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 px-6 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                        Enviando...
                      </div>
                    ) : (
                      <>
                        Enviar Mensaje
                        <svg className="w-5 h-5 ml-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Información de Contacto Mejorada */}
          <div className="space-y-8 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            {/* Tarjeta de Información Principal */}
            <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-float transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800">Información de Contacto</h3>
                <p className="text-gray-600 mt-2">Estamos aquí para ayudarte</p>
              </div>

              <div className="space-y-6">
                {settings.address && (
                  <div className="flex items-start group">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center flex-shrink-0 group-hover:animate-pulse transition-transform duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 20l-4.95-6.05a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-800 mb-1">Dirección</h4>
                      <p className="text-gray-600 group-hover:text-blue-600 transition-colors">{settings.address}</p>
                    </div>
                  </div>
                )}
                
                {settings.phone && (
                  <div className="flex items-start group">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 group-hover:animate-pulse transition-transform duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-800 mb-1">Teléfono</h4>
                      <a href={`tel:${settings.phone}`} className="text-gray-600 group-hover:text-green-600 transition-colors hover:underline">
                        {settings.phone}
                      </a>
                    </div>
                  </div>
                )}
                
                {settings.contactEmail && (
                  <div className="flex items-start group">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0 group-hover:animate-pulse transition-transform duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-800 mb-1">Email</h4>
                      <a href={`mailto:${settings.contactEmail}`} className="text-gray-600 group-hover:text-purple-600 transition-colors hover:underline">
                        {settings.contactEmail}
                      </a>
                    </div>
                  </div>
                )}
                
                <div className="flex items-start group">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center flex-shrink-0 group-hover:animate-pulse transition-transform duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-gray-800 mb-1">Horario de Atención</h4>
                    <p className="text-gray-600 group-hover:text-orange-600 transition-colors">Lunes a Viernes: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tarjeta de Redes Sociales */}
            <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-float transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800">Síguenos en Redes Sociales</h3>
              </div>
              
              <div className="flex justify-center space-x-4">
                <a href="#" className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-110 hover:rotate-12">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-110 hover:rotate-12">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                  </svg>
                </a>
                <a href="#" className="w-12 h-12 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full flex items-center justify-center text-white hover:from-pink-600 hover:to-pink-700 transition-all duration-300 transform hover:scale-110 hover:rotate-12">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;