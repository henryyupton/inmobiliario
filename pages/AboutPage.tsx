import React, { useState, useEffect } from 'react';
import { SiteSettings, TeamMember } from '../types';

const AboutPage: React.FC = () => {
  const [settings, setSettings] = useState<Partial<SiteSettings>>({});
  const [teamMembersData, setTeamMembersData] = useState<TeamMember[]>([]);
  const [loadingSettings, setLoadingSettings] = useState(true);
  const [loadingTeam, setLoadingTeam] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSettingsAndTeam = async () => {
      try {
        // Fetch Site Settings
        const settingsResponse = await fetch('http://localhost:3001/api/content/settings');
        if (settingsResponse.ok) {
          const data = await settingsResponse.json();
          setSettings(data);
        } else {
          setError('Failed to fetch site settings');
        }
        setLoadingSettings(false);

        // Fetch Team Members
        const teamResponse = await fetch('http://localhost:3001/api/team');
        if (teamResponse.ok) {
          const data = await teamResponse.json();
          setTeamMembersData(data);
        } else {
          setError('Failed to fetch team members');
        }
        setLoadingTeam(false);

      } catch (err) {
        setError('Failed to connect to the server');
        setLoadingSettings(false);
        setLoadingTeam(false);
      }
    };
    fetchSettingsAndTeam();
  }, []);

  const headerImageUrl = settings.aboutHeaderImageUrl ? `http://localhost:3001${settings.aboutHeaderImageUrl}` : 'https://picsum.photos/seed/about/1200/400';
  const historyImageUrl = settings.aboutHistoryImageUrl ? `http://localhost:3001${settings.aboutHistoryImageUrl}` : 'https://picsum.photos/seed/building/600/400';

  if (loadingSettings || loadingTeam) {
    return <div className="text-center py-16">Cargando contenido...</div>;
  }

  if (error) {
    return <div className="text-red-500 text-center py-16">Error: {error}</div>;
  }

  return (
    <div>
      {/* Hero Section Mejorado */}
      <div className="relative bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 h-[80vh] min-h-[500px] flex items-center justify-center text-white overflow-hidden">
        {/* Fondo con imagen */}
        <div className="absolute inset-0">
          <img src={headerImageUrl} alt="Oficina moderna de Kaluconstruye" className="w-full h-full object-cover opacity-40" />
        </div>
        
        {/* Overlay de gradiente */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
        
        {/* Contenido con animación */}
        <div className="relative z-10 text-center animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-transparent bg-clip-text">
              Sobre Kaluconstruye
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
            Experiencia, calidad y compromiso en cada proyecto
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20">
        {/* Sección de Historia Mejorada */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">
                Nuestra Historia
              </span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              {settings.aboutHistory || 'Kaluconstruye nació en 2010 con una visión clara: revolucionar el sector inmobiliario a través de la calidad, la innovación y un profundo compromiso con nuestros clientes. Fundada por Juan Carlos Kalú, un apasionado de la arquitectura y la construcción, nuestra empresa ha crecido hasta convertirse en un referente en el mercado.'}
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              {'Creemos que una propiedad es más que solo ladrillos y cemento; es el escenario donde se construyen vidas, sueños y futuros. Por eso, cada proyecto que emprendemos y cada propiedad que ofrecemos lleva nuestro sello de excelencia y atención al detalle.'}
            </p>
          </div>
          <div className="animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <div className="relative group">
              <img
                src={historyImageUrl}
                alt="Edificio emblemático construido por Kaluconstruye"
                className="rounded-2xl shadow-2xl w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>
        </div>

        {/* Misión y Visión Mejoradas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-float transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">Misión</h3>
            </div>
            <p className="text-gray-700 leading-relaxed text-center">
              {settings.aboutMission || 'Ofrecer soluciones inmobiliarias integrales que superen las expectativas de nuestros clientes, basadas en la confianza, la transparencia y la excelencia profesional.'}
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up" style={{animationDelay: '0.8s'}}>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-float transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">Visión</h3>
            </div>
            <p className="text-gray-700 leading-relaxed text-center">
              {settings.aboutVision || 'Ser la empresa líder en el sector inmobiliario, reconocida por nuestra innovación, calidad constructiva y por crear comunidades sostenibles que mejoren la calidad de vida.'}
            </p>
          </div>
        </div>
      </div>
      
      {/* Sección del Equipo Mejorada */}
      <div className="bg-gradient-to-br from-gray-50 to-blue-50 py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">
                Conoce a Nuestro Equipo
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Las personas que hacen posible cada proyecto con pasión y dedicación
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembersData.map((member, index) => (
              <div
                key={member.id}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up overflow-hidden"
                style={{animationDelay: `${index * 0.2}s`}}
              >
                {/* Imagen del equipo con efecto hover */}
                <div className="relative overflow-hidden h-64">
                  <img
                    src={`http://localhost:3001${member.imageUrl}`}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                {/* Información del equipo */}
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                    {member.name}
                  </h4>
                  <p className="text-blue-600 font-medium mb-4 group-hover:text-indigo-600 transition-colors">
                    {member.role}
                  </p>
                  
                  {/* Redes sociales (placeholder para futura implementación) */}
                  <div className="flex space-x-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a href="#" className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                      </svg>
                    </a>
                    <a href="#" className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                      </svg>
                    </a>
                    <a href="#" className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;