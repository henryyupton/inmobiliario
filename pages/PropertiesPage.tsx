import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import PropertyFilter, { FilterState } from '../components/PropertyFilter';
import type { Property } from '../types';

const PropertiesPage: React.FC = () => {
  const [allProperties, setAllProperties] = useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [filters, setFilters] = useState<FilterState>({
    type: 'any',
    location: 'any',
    price: 'any',
    bedrooms: 'any',
  });
  const [error, setError] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/content/properties');
        if (response.ok) {
          const data = await response.json();
          setAllProperties(data);
          setFilteredProperties(data); // Initialize filtered properties with all properties
        } else {
          setError('Failed to fetch properties');
        }
      } catch (error) {
        setError('Failed to connect to the server');
      }
    };
    fetchProperties();
  }, []);

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  useEffect(() => {
    let result = allProperties;

    // Filter by type
    if (filters.type !== 'any') {
      result = result.filter(p => p.type === filters.type);
    }

    // Filter by location (city)
    if (filters.location !== 'any') {
      result = result.filter(p => p.city === filters.location);
    }
    
    // Filter by bedrooms
    if (filters.bedrooms !== 'any') {
       result = result.filter(p => p.bedrooms >= parseInt(filters.bedrooms, 10));
    }
    
    // Filter by price
    if (filters.price !== 'any') {
      const [min, max] = filters.price.split('-').map(Number);
      result = result.filter(p => {
        if (max) {
          return p.price >= min && p.price <= max;
        }
        return p.price >= min;
      });
    }

    setFilteredProperties(result);
  }, [filters, allProperties]); // Depend on allProperties to re-filter when data arrives

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="bg-gradient-to-br from-blue-800 via-indigo-800 to-purple-800 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <nav className="flex justify-center items-center space-x-2 mb-8">
            <NavLink to="/" className="text-white/70 hover:text-white transition-colors">Inicio</NavLink>
            <span>/</span>
            <span className="text-white">Propiedades</span>
          </nav>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            Encuentra tu Propiedad Ideal
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Explora nuestro catálogo completo de casas y departamentos con las mejores ubicaciones y precios.
          </p>
        </div>
      </div>
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <PropertyFilter onFilterChange={handleFilterChange} />
        </div>
        
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">
            {filteredProperties.length} Propiedades Encontradas
          </h2>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Vista:</span>
            <div className="flex bg-gray-200 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-white shadow text-gray-800'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  viewMode === 'list'
                    ? 'bg-white shadow text-gray-800'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Lista
              </button>
            </div>
          </div>
        </div>
        
        {filteredProperties.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map((property, index) => (
                <div key={property.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <PropertyCard property={property} />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {filteredProperties.map((property, index) => (
                <div key={property.id} className="bg-white rounded-lg shadow-md p-6 animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="md:w-1/3">
                      <img
                        src={`http://localhost:3001${property.mainImage}`}
                        alt={property.title}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    </div>
                    <div className="md:w-2/3">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{property.title}</h3>
                      <p className="text-2xl font-bold text-blue-600 mb-2">${property.price.toLocaleString()}</p>
                      <p className="text-gray-600 mb-2">{property.city}, {property.location}</p>
                      <div className="flex gap-4 text-sm text-gray-500 mb-4">
                        <span>{property.bedrooms} habitaciones</span>
                        <span>{property.bathrooms} baños</span>
                        <span>{property.area} m²</span>
                      </div>
                      <p className="text-gray-700 mb-4">{property.description}</p>
                      <div className="flex gap-2">
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                          {property.type}
                        </span>
                        {property.featured && (
                          <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm">
                            Destacado
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="text-6xl mb-4">🏠</div>
              <h2 className="text-2xl font-semibold text-gray-700 mb-2">No se encontraron propiedades</h2>
              <p className="text-gray-500 mb-6">Intenta ajustar tus filtros de búsqueda para encontrar más resultados.</p>
              <button
                onClick={() => setFilters({ type: 'any', location: 'any', price: 'any', bedrooms: 'any' })}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Limpiar Filtros
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertiesPage;
