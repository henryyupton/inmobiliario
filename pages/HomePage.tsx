import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import type { Service, Testimonial, BlogPost, Property } from '../types';
import { useSiteSettings } from '../context/SiteSettingsContext';

const Hero: React.FC<{ siteSettings: any }> = ({ siteSettings }) => {
  const backgroundUrl = siteSettings?.homeBackgroundUrl
    ? `http://localhost:3001${siteSettings.homeBackgroundUrl}`
    : 'https://picsum.photos/seed/hero/1600/900';

  const isVideo = backgroundUrl.match(/\.(mp4|webm|mov)$/i);

  return (
    <div className="relative bg-gray-900 text-white h-[70vh] min-h-[500px] flex items-center overflow-hidden">
      {/* Fondo con efecto de gradiente sutil */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/10 to-indigo-900/20"></div>
      
      <div className="absolute inset-0 overflow-hidden">
        {isVideo ? (
          <video
            src={backgroundUrl}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-30"
          />
        ) : (
          <img
            src={backgroundUrl}
            alt="Vista panorámica de una ciudad moderna con edificios de lujo"
            className="w-full h-full object-cover opacity-30"
          />
        )}
      </div>
      
      {/* Overlay de gradiente para mejor legibilidad */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
      
      <div className="relative container mx-auto px-6 text-center z-10">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in-down">
          {siteSettings?.homeTitle || 'Construimos Hogares, Creamos Futuros'}
        </h1>
        <p className="text-xl md:text-2xl mb-10 max-w-4xl mx-auto animate-fade-in-up text-gray-100">
          {siteSettings?.homeSubtitle || 'En Kaluconstruye, convertimos tus sueños en realidad con propiedades de alta calidad y un servicio excepcional.'}
        </p>
        <Link
          to="/propiedades"
          className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-bold py-4 px-10 rounded-full hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105 inline-block shadow-lg hover:shadow-xl animate-fade-in-up"
        >
          Explora Propiedades
          <svg className="w-5 h-5 ml-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>
    </div>
  );
};

const ServicesSection: React.FC = () => {
    const services: Service[] = [
        {
            id: '1',
            title: 'Venta de Propiedades',
            description: 'Te ayudamos a encontrar el comprador ideal para tu casa o departamento con un servicio profesional y personalizado.',
            imageUrl: '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: '2',
            title: 'Renta y Administración',
            description: 'Gestionamos tu propiedad en renta para que no te preocupes por nada, maximizando tu rentabilidad.',
            imageUrl: '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: '3',
            title: 'Proyectos de Construcción',
            description: 'Desarrollamos proyectos inmobiliarios desde cero con la más alta calidad y estándares modernos.',
            imageUrl: '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
    ];

    const serviceIcons = [
        '🏠', // Casa para venta
        '📊', // Gráficos para administración
        '🏗️', // Construcción
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="container mx-auto px-6">
                {/* Header con animación */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 animate-fade-in-up">
                        Nuestros Servicios
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up" style={{animationDelay: '0.2s', animationFillMode: 'both'}}>
                        Ofrecemos soluciones integrales en el sector inmobiliario para satisfacer todas tus necesidades con excelencia profesional.
                    </p>
                </div>

                {/* Grid de servicios con animaciones */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {services.map((service, index) => (
                        <div
                            key={service.id}
                            className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up"
                            style={{animationDelay: `${index * 0.2}s`, animationFillMode: 'both'}}
                        >
                            {/* Icono flotante */}
                            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-2xl text-white shadow-lg group-hover:animate-float transition-transform duration-300">
                                {serviceIcons[index]}
                            </div>
                            
                            {/* Contenido */}
                            <div className="p-8 pt-12">
                                <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                                    {service.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed mb-6">
                                    {service.description}
                                </p>
                                
                                {/* Botón de acción */}
                                <button className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-300 group-hover:translate-x-1 transition-transform">
                                    Conocer más
                                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>

                            {/* Efecto de gradiente en hover */}
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                        </div>
                    ))}
                </div>

                {/* Botón principal con animación */}
                <div className="text-center animate-fade-in-up" style={{animationDelay: '0.8s', animationFillMode: 'both'}}>
                    <Link
                        to="/servicios"
                        className="inline-flex items-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 px-8 rounded-full hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                        <span>Ver Todos los Servicios</span>
                        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
};


const TestimonialsSection: React.FC<{ testimonials: Testimonial[] }> = ({ testimonials }) => (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="container mx-auto px-6">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 animate-fade-in-up">
                    Lo que dicen nuestros clientes
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up" style={{animationDelay: '0.2s', animationFillMode: 'both'}}>
                    La satisfacción de nuestros clientes es nuestra mayor inspiración y el motor de nuestro éxito.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((testimonial: Testimonial, index: number) => (
                    <div
                        key={index}
                        className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 animate-fade-in-up"
                        style={{animationDelay: `${index * 0.2}s`, animationFillMode: 'both'}}
                    >
                        {/* Icono de comilla */}
                        <div className="text-4xl text-blue-200 mb-6">"</div>
                        <p className="text-gray-600 italic mb-6 leading-relaxed">
                            "{testimonial.quote}"
                        </p>
                        <div className="flex items-center">
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                                {testimonial.author.charAt(0)}
                            </div>
                            <div>
                                <p className="font-bold text-gray-800">{testimonial.author}</p>
                                <p className="text-sm text-gray-500">{testimonial.location}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);


const BlogPreview: React.FC<{ blogPosts: BlogPost[] }> = ({ blogPosts }) => (
    <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 animate-fade-in-up">
                    Nuestro Blog
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up" style={{animationDelay: '0.2s', animationFillMode: 'both'}}>
                    Artículos, consejos y noticias del mundo inmobiliario para mantenerte informado y tomar las mejores decisiones.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {blogPosts.slice(0, 3).map((post, index) => (
                    <div
                        key={post.id}
                        className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 animate-fade-in-up"
                        style={{animationDelay: `${index * 0.2}s`, animationFillMode: 'both'}}
                    >
                        {/* Imagen con efecto de hover */}
                        <div className="relative overflow-hidden">
                            <img
                                src={post.imageUrl}
                                alt={post.title}
                                className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>
                        <div className="p-8">
                            <p className="text-sm text-blue-600 font-semibold mb-3">{post.date}</p>
                            <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                                {post.title}
                            </h3>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                {post.excerpt}
                            </p>
                            <Link
                                to={`/blog?id=${post.id}`}
                                className="inline-flex items-center text-blue-600 font-semibold hover:text-yellow-500 transition-colors duration-300 group-hover:translate-x-1 transition-transform"
                            >
                                Leer más
                                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const HomePage: React.FC = () => {
  const { siteSettings } = useSiteSettings();
  const [featuredProperties, setFeaturedProperties] = useState<Property[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Featured Properties
        const propertiesResponse = await fetch('http://localhost:3001/api/content/properties');
        if (propertiesResponse.ok) {
          const allProperties: Property[] = await propertiesResponse.json();
          setFeaturedProperties(allProperties.filter(p => p.featured));
        } else {
          setError('Failed to fetch properties');
        }

        // Fetch Blog Posts
        const blogPostsResponse = await fetch('http://localhost:3001/api/content/blog-posts');
        if (blogPostsResponse.ok) {
          const data = await blogPostsResponse.json();
          setBlogPosts(data);
        } else {
          setError('Failed to fetch blog posts');
        }

        // Fetch Testimonials
        const testimonialsResponse = await fetch('http://localhost:3001/api/content/testimonials');
        if (testimonialsResponse.ok) {
          const data = await testimonialsResponse.json();
          // Clear existing testimonials before setting new ones
          setTestimonials(data);
        } else {
          setError('Failed to fetch testimonials');
        }

      } catch (error) {
        setError('Failed to connect to the server');
      }
    };

    fetchData();
  }, []);

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  return (
    <>
      <Hero siteSettings={siteSettings} />
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 animate-fade-in-up">
              Propiedades Destacadas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up" style={{animationDelay: '0.2s', animationFillMode: 'both'}}>
              Descubre nuestras propiedades más exclusivas, cuidadosamente seleccionadas para ofrecerte la mejor experiencia inmobiliaria.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property, index) => (
              <div
                key={property.id}
                className="group animate-fade-in-up"
                style={{animationDelay: `${index * 0.1}s`, animationFillMode: 'both'}}
              >
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <ServicesSection />
      <TestimonialsSection testimonials={testimonials} />
      <BlogPreview blogPosts={blogPosts} />
       <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-24">
           <div className="container mx-auto px-6 text-center">
             <div className="max-w-4xl mx-auto">
               <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
                 ¿Listo para encontrar tu próximo hogar?
               </h2>
               <p className="text-xl text-blue-200 mb-12 leading-relaxed animate-fade-in-up" style={{animationDelay: '0.2s', animationFillMode: 'both'}}>
                 Nuestro equipo de expertos está listo para ayudarte en cada paso del camino. Contáctanos hoy y empecemos a construir tu futuro juntos.
               </p>
               <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up" style={{animationDelay: '0.4s', animationFillMode: 'both'}}>
                 <Link
                   to="/contacto"
                   className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-bold py-4 px-8 rounded-full hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105 inline-block shadow-lg hover:shadow-xl"
                 >
                   Contáctanos Ahora
                   <svg className="w-5 h-5 ml-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                   </svg>
                 </Link>
                 <Link
                   to="/propiedades"
                   className="bg-transparent border-2 border-white text-white font-bold py-4 px-8 rounded-full hover:bg-white hover:text-blue-900 transition-all duration-300 transform hover:scale-105 inline-block"
                 >
                   Ver Propiedades
                   <svg className="w-5 h-5 ml-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                   </svg>
                 </Link>
               </div>
             </div>
           </div>
         </section>
    </>
  );
};

export default HomePage;