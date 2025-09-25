import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SiteSettings } from '../types';

const Footer: React.FC = () => {
  const [siteSettings, setSiteSettings] = useState<Partial<SiteSettings>>({});

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/content/settings');
        if (response.ok) {
          const data = await response.json();
          setSiteSettings(data);
        } else {
          console.error('Failed to fetch site settings');
        }
      } catch (error) {
        console.error('Failed to connect to the server', error);
      }
    };
    fetchSettings();
  }, []);

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 text-gray-300 pt-16 relative overflow-hidden">
      {/* Fondo con patrón sutil */}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
      
      {/* Patrones decorativos */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 via-blue-400 to-purple-400 opacity-50"></div>
      <div className="absolute top-4 left-0 w-full h-0.5 bg-gradient-to-r from-yellow-400 via-blue-400 to-purple-400 opacity-30"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 animate-fade-in-up">
          
          {/* Sección de Logo y Descripción */}
          <div className="animate-fade-in-up" style={{animationDelay: '0.1s'}}>
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start mb-4 group">
                <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:animate-float transition-transform duration-300">
                  Kalu<span className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-transparent bg-clip-text">construye</span>
                </h3>
              </div>
              <p className="text-gray-400 leading-relaxed mb-4">
                Construyendo sueños, creando hogares. Tu socio de confianza en bienes raíces.
              </p>
              <div className="flex justify-center md:justify-start">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center group-hover:animate-pulse transition-transform duration-300">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Navegación Mejorada */}
          <div className="animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <h4 className="text-lg md:text-xl font-bold text-white mb-6 flex items-center">
              <span className="bg-gradient-to-r from-blue-400 to-indigo-400 text-transparent bg-clip-text mr-2">
                Navegación
              </span>
              <div className="w-8 h-0.5 bg-gradient-to-r from-blue-400 to-indigo-400 ml-2"></div>
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/propiedades" className="block group relative overflow-hidden">
                  <span className="relative z-10 text-gray-300 group-hover:text-yellow-400 transition-colors duration-300">
                    Propiedades
                  </span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-500 group-hover:w-full transition-all duration-300"></div>
                </Link>
              </li>
              <li>
                <Link to="/nosotros" className="block group relative overflow-hidden">
                  <span className="relative z-10 text-gray-300 group-hover:text-yellow-400 transition-colors duration-300">
                    Sobre Nosotros
                  </span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-500 group-hover:w-full transition-all duration-300"></div>
                </Link>
              </li>
              <li>
                <Link to="/servicios" className="block group relative overflow-hidden">
                  <span className="relative z-10 text-gray-300 group-hover:text-yellow-400 transition-colors duration-300">
                    Servicios
                  </span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-500 group-hover:w-full transition-all duration-300"></div>
                </Link>
              </li>
              <li>
                <Link to="/blog" className="block group relative overflow-hidden">
                  <span className="relative z-10 text-gray-300 group-hover:text-yellow-400 transition-colors duration-300">
                    Blog
                  </span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-500 group-hover:w-full transition-all duration-300"></div>
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="block group relative overflow-hidden">
                  <span className="relative z-10 text-gray-300 group-hover:text-yellow-400 transition-colors duration-300">
                    Contacto
                  </span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-500 group-hover:w-full transition-all duration-300"></div>
                </Link>
              </li>
              <li>
                <Link to="/politica-privacidad" className="block group relative overflow-hidden">
                  <span className="relative z-10 text-gray-300 group-hover:text-yellow-400 transition-colors duration-300">
                    Políticas de Privacidad
                  </span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-500 group-hover:w-full transition-all duration-300"></div>
                </Link>
              </li>
            </ul>
          </div>

          {/* Información de Contacto Mejorada */}
          <div className="animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            <h4 className="text-lg md:text-xl font-bold text-white mb-6 flex items-center">
              <span className="bg-gradient-to-r from-green-400 to-emerald-400 text-transparent bg-clip-text mr-2">
                Contacto
              </span>
              <div className="w-8 h-0.5 bg-gradient-to-r from-green-400 to-emerald-400 ml-2"></div>
            </h4>
            <ul className="space-y-4">
              {siteSettings.address && (
                <li className="group flex items-start">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center flex-shrink-0 group-hover:animate-pulse transition-transform duration-300 mr-3">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span className="text-gray-300 group-hover:text-blue-400 transition-colors duration-300">
                    {siteSettings.address}
                  </span>
                </li>
              )}
              {siteSettings.phone && (
                <li className="group flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 group-hover:animate-pulse transition-transform duration-300 mr-3">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <a href={`tel:${siteSettings.phone}`} className="text-gray-300 group-hover:text-green-400 transition-colors duration-300 hover:underline">
                    {siteSettings.phone}
                  </a>
                </li>
              )}
              {siteSettings.contactEmail && (
                <li className="group flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0 group-hover:animate-pulse transition-transform duration-300 mr-3">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <a href={`mailto:${siteSettings.contactEmail}`} className="text-gray-300 group-hover:text-purple-400 transition-colors duration-300 hover:underline">
                    {siteSettings.contactEmail}
                  </a>
                </li>
              )}
            </ul>
          </div>
          
          {/* Redes Sociales Mejoradas */}
          <div className="animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <h4 className="text-lg md:text-xl font-bold text-white mb-6 flex items-center">
              <span className="bg-gradient-to-r from-pink-400 to-rose-400 text-transparent bg-clip-text mr-2">
                Síguenos
              </span>
              <div className="w-8 h-0.5 bg-gradient-to-r from-pink-400 to-rose-400 ml-2"></div>
            </h4>
            <div className="flex flex-wrap gap-3">
              {siteSettings.facebookUrl && (
                <a href={siteSettings.facebookUrl} target="_blank" rel="noopener noreferrer" className="group relative overflow-hidden">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-lg group-hover:shadow-blue-500/25">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </a>
              )}
              {siteSettings.instagramUrl && (
                <a href={siteSettings.instagramUrl} target="_blank" rel="noopener noreferrer" className="group relative overflow-hidden">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full flex items-center justify-center text-white transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-lg group-hover:shadow-pink-500/25">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.013-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.793 2.013 10.147 2 12.315 2zm0 1.623c-2.392 0-2.72.009-3.667.053-1.002.046-1.583.2-1.943.363-.455.2-.77.427-1.104.761-.334.334-.56.65-.76 1.104-.164.36-.318.94-.364 1.944-.043.946-.052 1.275-.052 3.666s.009 2.72.052 3.667c.046 1.002.2 1.583.364 1.943.2.455.427.77.76 1.104.334.334.65.56 1.104.76.36.164.94.318 1.944.364.946.043 1.275.052 3.666.052s2.72-.009 3.667-.052c1.002-.046 1.583-.2 1.943-.364.455-.2.77-.427 1.104-.76.334-.334.65-.56 1.104-.76-.36-.164-.94-.318-1.944-.364-.946-.043-1.275-.052-3.666-.052zM12 6.865a5.135 5.135 0 100 10.27 5.135 5.135 0 000-10.27zm0 1.623a3.512 3.512 0 110 7.024 3.512 3.512 0 010-7.024zM16.862 6.31a1.182 1.182 0 100 2.364 1.182 1.182 0 000-2.364z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </a>
              )}
              {siteSettings.linkedinUrl && (
                <a href={siteSettings.linkedinUrl} target="_blank" rel="noopener noreferrer" className="group relative overflow-hidden">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-700 to-blue-800 rounded-full flex items-center justify-center text-white transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-lg group-hover:shadow-blue-500/25">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-800 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </a>
              )}
              {siteSettings.tiktokUrl && (
                <a href={siteSettings.tiktokUrl} target="_blank" rel="noopener noreferrer" className="group relative overflow-hidden">
                  <div className="w-12 h-12 bg-gradient-to-r from-black to-gray-800 rounded-full flex items-center justify-center text-white transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-lg group-hover:shadow-gray-500/25">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.05-4.86-.95-6.69-2.81-1.75-1.76-2.59-4.18-2.61-6.75-.02-2.5.54-5.01 1.86-7.06 1.3-2.02 3.42-3.39 5.83-3.77.2-.03.4-.05.59-.07.02 2.87 0 5.74-.01 8.61.01.21.05.42.12.62.24.69.83 1.17 1.57 1.24.72.07 1.44-.16 1.95-.68.51-.52.76-1.23.76-1.94-.01-2.88 0-5.76-.02-8.64z"/>
                    </svg>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-black to-gray-800 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </a>
              )}
              {siteSettings.phone && (
                <a href={`https://wa.me/${siteSettings.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="group relative overflow-hidden">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center text-white transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-lg group-hover:shadow-green-500/25">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91s-4.45-9.91-9.91-9.91zM17.51 16.2c-.28-.14-1.64-.81-1.9- .91s-.44-.14-.63.14-.72.91-.88 1.1-.33.21-.61.07s-1.16-.43-2.2-1.36c-.81-.72-1.36-1.61-1.52-1.88s-.02-.42.12-.56l.37-.42c.16-.18.21-.3.32-.5.1-.2.05-.37-.02-.52s-.63-1.51-.86-2.08-.45-.48-.63-.49c-.18-.01-.39-.01-.59-.01s-.52.07-.79.35c-.27.28-1.04 1.01-1.04 2.48s1.06 2.88 1.21 3.08c.14.2 2.09 3.2 5.05 4.45.71.3 1.26.48 1.7.62.78.25 1.48.22 2.05.13.62-.08 1.64-.67 1.87-1.32.23-.65.23-1.21.16-1.32c-.07-.12-.26-.2-.54-.34z"/>
                    </svg>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-600 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </a>
              )}
            </div>
          </div>
        </div>
        
        {/* Copyright Mejorado */}
        <div className="mt-12 pt-8 pb-8 animate-fade-in-up" style={{animationDelay: '0.5s'}}>
          <div className="border-t border-gray-700 pt-6 pb-6">
            <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
              <p className="text-gray-400 text-sm mb-4 md:mb-0">
                &copy; {new Date().getFullYear()} Kaluconstruye Inmobiliaria. Todos los derechos reservados.
              </p>
              <div className="flex space-x-6">
                <Link to="/politica-privacidad" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm">
                  Políticas de Privacidad
                </Link>
                <Link to="/terminos-condiciones" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm">
                  Términos y Condiciones
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
