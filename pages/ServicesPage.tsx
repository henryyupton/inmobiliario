
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Service } from '../types';

const ServicesPage: React.FC = () => {
    const services: Service[] = [
        {
            id: '1',
            title: 'Venta de Propiedades',
            description: 'Te acompañamos en todo el proceso de venta de tu inmueble, desde la valuación profesional hasta la firma final. Utilizamos estrategias de marketing digital avanzadas para llegar al comprador ideal en el menor tiempo posible.',
            imageUrl: '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: '2',
            title: 'Renta de Inmuebles',
            description: 'Encontramos al inquilino perfecto para tu propiedad, realizando una investigación exhaustiva y gestionando todos los trámites legales para tu tranquilidad.',
            imageUrl: '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: '3',
            title: 'Administración de Propiedades',
            description: 'Nos encargamos de todo: cobro de rentas, mantenimiento, pago de servicios y atención a inquilinos. Maximiza la rentabilidad de tu inversión sin preocupaciones.',
            imageUrl: '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: '4',
            title: 'Construcción y Remodelación',
            description: 'Nuestro equipo de arquitectos e ingenieros desarrolla y ejecuta proyectos de construcción y remodelación con los más altos estándares de calidad, diseño y funcionalidad.',
            imageUrl: '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: '5',
            title: 'Asesoría de Inversión',
            description: 'Te ofrecemos análisis de mercado y asesoría experta para que tomes las mejores decisiones de inversión en bienes raíces, identificando oportunidades de alto rendimiento.',
            imageUrl: '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: '6',
            title: 'Gestoría y Trámites Legales',
            description: 'Facilitamos todos los procesos legales y notariales relacionados con la compra, venta o renta de propiedades, garantizando seguridad y certeza jurídica en cada operación.',
            imageUrl: '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
    ];

    const serviceIcons = [
        '🔑', // Venta
        '📄', // Renta
        '🛠️', // Administración
        '🏗️', // Construcción
        '📈', // Asesoría
        '⚖️', // Legales
    ];

    const [hoveredService, setHoveredService] = useState<number | null>(null);

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-20">
                <div className="absolute inset-0 bg-black opacity-20"></div>
                <div className="relative container mx-auto px-6 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
                        Nuestros Servicios
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto animate-fade-in-up" style={{animationDelay: '0.2s', animationFillMode: 'both'}}>
                        Soluciones inmobiliarias integrales diseñadas para satisfacer todas tus necesidades con excelencia profesional
                    </p>
                </div>
            </div>

            {/* Services Grid */}
            <div className="py-20 bg-gradient-to-b from-blue-50 to-white">
                <div className="container mx-auto px-6">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-800 mb-4">Especialistas en Soluciones Inmobiliarias</h2>
                        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
                            Con años de experiencia en el mercado, ofrecemos servicios integrales que cubren todas las etapas del ciclo inmobiliario, asegurando la máxima satisfacción de nuestros clientes.
                        </p>
                    </div>

                    {/* Services Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                        {services.map((service, index) => (
                            <div
                                key={service.id}
                                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden animate-fade-in-up"
                                style={{animationDelay: `${index * 0.15}s`, animationFillMode: 'both'}}
                                onMouseEnter={() => setHoveredService(index)}
                                onMouseLeave={() => setHoveredService(null)}
                            >
                                {/* Icon Background */}
                                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
                                
                                {/* Icon Container */}
                                <div className="relative pt-8 pb-6 text-center">
                                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full text-3xl text-white shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                                        {serviceIcons[index]}
                                    </div>
                                </div>
                                
                                {/* Content */}
                                <div className="p-8">
                                    <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed mb-6">
                                        {service.description}
                                    </p>
                                    
                                    {/* Learn More Button */}
                                    <button className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-300 group-hover:translate-x-1 transition-transform">
                                        Conocer más
                                        <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                </div>

                                {/* Hover Overlay */}
                                <div className={`absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-10 transition-opacity duration-500 ${hoveredService === index ? 'opacity-10' : ''}`}></div>
                            </div>
                        ))}
                    </div>

                    {/* Stats Section */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                        <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
                            <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
                            <div className="text-xl text-gray-700">Proyectos Completados</div>
                        </div>
                        <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
                            <div className="text-4xl font-bold text-blue-600 mb-2">15+</div>
                            <div className="text-xl text-gray-700">Años de Experiencia</div>
                        </div>
                        <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
                            <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
                            <div className="text-xl text-gray-700">Satisfacción Clientes</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-blue-800 to-indigo-800 text-white py-20">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-4xl font-bold mb-6 animate-fade-in-up">
                        ¿Tienes un proyecto en mente?
                    </h2>
                    <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto animate-fade-in-up" style={{animationDelay: '0.2s', animationFillMode: 'both'}}>
                        Ya sea que busques comprar, vender, rentar o construir, estamos aquí para ayudarte. Nuestro equipo de expertos está listo para asesorarte en cada paso del camino.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{animationDelay: '0.4s', animationFillMode: 'both'}}>
                        <Link
                            to="/contacto"
                            className="inline-flex items-center bg-yellow-400 text-gray-900 font-bold py-4 px-8 rounded-full hover:bg-yellow-500 transform hover:scale-105 transition-all duration-300 shadow-lg"
                        >
                            <span>Agenda una Cita</span>
                            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </Link>
                        <Link
                            to="/propiedades"
                            className="inline-flex items-center bg-transparent border-2 border-white text-white font-bold py-4 px-8 rounded-full hover:bg-white hover:text-blue-800 transform hover:scale-105 transition-all duration-300"
                        >
                            <span>Ver Propiedades</span>
                            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ServicesPage;
