import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Property } from '../types';

// Helper to format price
const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
};

const FeatureList: React.FC<{ title: string; features: string[] }> = ({ title, features }) => (
    <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">{title}</h2>
        <ul className="space-y-2">
            {features.map((feature, index) => (
                <li key={index} className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    <span className="text-gray-700">{feature}</span>
                </li>
            ))}
        </ul>
    </div>
);


const PropertyDetailPage: React.FC = () => {
    const { propertyId } = useParams<{ propertyId: string }>();
    const [property, setProperty] = useState<Property | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const response = await fetch(`http://localhost:3001/api/content/properties/${propertyId}`);
                if (response.ok) {
                    const data = await response.json();
                    setProperty(data);
                } else {
                    setError('Property not found');
                }
            } catch (error) {
                setError('Failed to connect to the server');
            } finally {
                setLoading(false);
            }
        };
        fetchProperty();
    }, [propertyId]);

    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        if (property) {
            setCurrentImageIndex(0); // Reset image index when property changes
        }
    }, [property]);

    if (loading) {
        return (
            <div className="text-center py-20 min-h-screen container mx-auto px-6">
                <h1 className="text-3xl font-bold text-gray-800">Cargando propiedad...</h1>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-20 min-h-screen container mx-auto px-6">
                <h1 className="text-3xl font-bold text-red-600">Error: {error}</h1>
                <p className="mt-4 text-gray-600">No se pudo cargar la propiedad.</p>
                <Link to="/propiedades" className="mt-8 inline-block bg-blue-800 text-white font-bold py-3 px-6 rounded-md hover:bg-blue-900 transition-colors">
                    Volver a Propiedades
                </Link>
            </div>
        );
    }

    if (!property) {
        return (
            <div className="text-center py-20 min-h-screen container mx-auto px-6">
                <h1 className="text-3xl font-bold text-gray-800">Propiedad no encontrada</h1>
                <p className="mt-4 text-gray-600">La propiedad que buscas no existe o ha sido removida.</p>
                <Link to="/propiedades" className="mt-8 inline-block bg-blue-800 text-white font-bold py-3 px-6 rounded-md hover:bg-blue-900 transition-colors">
                    Volver a Propiedades
                </Link>
            </div>
        );
    }
    
    const handleNextImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % (property.images ? property.images.split(',').length : 1));
    };

    const handlePrevImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex - 1 + (property.images ? property.images.split(',').length : 1)) % (property.images ? property.images.split(',').length : 1));
    };

    const propertyImages = property.images ? property.images.split(',').map(url => `http://localhost:3001${url.trim()}`).filter(Boolean) : [];
    const mainImage = propertyImages[currentImageIndex] || `http://localhost:3001${property.mainImage}`;
    const apartmentFeaturesArray = property.apartmentFeatures ? property.apartmentFeatures.split(',') : [];
    const buildingFeaturesArray = property.buildingFeatures ? property.buildingFeatures.split(',') : [];

    return (
        <div className="bg-gray-50">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
                    
                    {/* Image Gallery */}
                    <div className="lg:col-span-3">
                        <div className="relative mb-4">
                            <img src={mainImage} alt={`Vista ${currentImageIndex + 1} de ${property.title}`} className="w-full h-auto max-h-[500px] object-cover rounded-lg shadow-lg" />
                            {propertyImages.length > 1 && (
                                <>
                                    <button onClick={handlePrevImage} aria-label="Imagen anterior" className="absolute left-3 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-opacity focus:outline-none focus:ring-2 focus:ring-white">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                                    </button>
                                    <button onClick={handleNextImage} aria-label="Siguiente imagen" className="absolute right-3 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-opacity focus:outline-none focus:ring-2 focus:ring-white">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                                    </button>
                                </>
                            )}
                        </div>
                        <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
                            {propertyImages.map((img, index) => (
                                <img
                                    key={index}
                                    src={img}
                                    alt={`Miniatura ${index + 1}`}
                                    className={`w-full h-20 object-cover rounded-md cursor-pointer transition-all duration-200 ${index === currentImageIndex ? 'ring-4 ring-blue-500 shadow-md' : 'opacity-60 hover:opacity-100'}`}
                                    onClick={() => setCurrentImageIndex(index)}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Property Details */}
                    <div className="lg:col-span-2">
                        <div className="bg-white p-8 rounded-lg shadow-lg h-full flex flex-col">
                            <span className={`inline-block px-3 py-1 text-sm font-semibold text-white rounded-full mb-4 self-start ${property.type === 'Venta' ? 'bg-green-600' : 'bg-blue-600'}`}>
                                {property.type}
                            </span>
                            <h1 className="text-3xl font-bold text-gray-800 mb-2">{property.title}</h1>
                            <p className="text-gray-600 mb-4 text-lg">{property.location}, {property.city}</p>
                            
                            <div className="mb-6">
                                <p className="text-4xl font-bold text-blue-800">{formatPrice(property.price)}</p>
                                <p className="text-lg text-gray-600">(Precio Negociable)</p>
                            </div>

                            <div className="grid grid-cols-3 gap-4 text-center border-y py-4 mb-6">
                                <div>
                                    <p className="text-xl font-bold">{property.bedrooms}</p>
                                    <p className="text-sm text-gray-600">Habitaciones</p>
                                </div>
                                 <div>
                                    <p className="text-xl font-bold">{property.bathrooms}</p>
                                    <p className="text-sm text-gray-600">Baños</p>
                                </div>
                                 <div>
                                    <p className="text-xl font-bold">{property.area} m²</p>
                                    <p className="text-sm text-gray-600">Área</p>
                                </div>
                            </div>
                            
                            <div className="flex-grow">
                                {apartmentFeaturesArray.length > 0 && <FeatureList title="Características del Departamento" features={apartmentFeaturesArray} />}
                                {buildingFeaturesArray.length > 0 && <FeatureList title="Características del Edificio" features={buildingFeaturesArray} />}
                                
                                <h2 className="text-xl font-semibold mb-3">Descripción General</h2>
                                <p className="text-gray-700 leading-relaxed">{property.description}</p>
                            </div>
                            
                            <Link to="/contacto" className="mt-8 w-full text-center bg-yellow-400 text-gray-900 font-bold py-3 px-8 rounded-full hover:bg-yellow-500 transition-transform duration-300 transform hover:scale-105 inline-block">
                                Solicitar Información
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyDetailPage;
