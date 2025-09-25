import React from 'react';
import type { Property } from '../types';
import { Link } from 'react-router-dom';

interface PropertyCardProps {
  property: Property;
}

const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
};

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <div className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 flex flex-col">
      <Link to={`/propiedades/${property.id}`} className="block">
        <div className="relative overflow-hidden">
          <img
            src={`http://localhost:3001${property.mainImage}`}
            alt={`Vista frontal de ${property.title}`}
            className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {/* Indicadores destacados */}
          {property.featured && (
            <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-3 py-1 rounded-full text-sm font-bold shadow-lg">
              Destacado
            </div>
          )}
          <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-bold text-white shadow-lg ${
            property.type === 'Venta' ? 'bg-gradient-to-r from-green-500 to-green-600' : 'bg-gradient-to-r from-blue-500 to-blue-600'
          }`}>
            {property.type}
          </div>
          {/* Overlay de información */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-end">
            <div className="transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 p-4 w-full">
              <div className="flex justify-between items-center text-white">
                <span className="text-sm font-medium">{property.bedrooms} Habitaciones</span>
                <span className="text-sm font-medium">{property.bathrooms} Baños</span>
                <span className="text-sm font-medium">{property.area} m²</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
          {property.title}
        </h3>
        
        <div className="flex items-center text-gray-600 mb-4">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {property.location}, {property.city}
        </div>
        
        <div className="flex justify-between items-center mb-4">
          <div className="text-2xl font-bold text-blue-600">
            {property.type === 'Venta' ? 'S/ ' : 'S/ '}
            {property.price.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500">{property.type}</div>
        </div>
        
        {/* Características principales */}
        <div className="flex justify-between text-sm text-gray-600 mb-6">
          <span>{property.bedrooms} Habitaciones</span>
          <span>{property.bathrooms} Baños</span>
          <span>{property.area} m²</span>
        </div>
        
        <div className="mt-auto">
          <Link
            to={`/propiedades/${property.id}`}
            className="block w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 text-center"
          >
            Ver Detalles
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;