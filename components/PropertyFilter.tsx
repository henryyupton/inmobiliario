import React, { useState } from 'react';

export interface FilterState {
  type: string;
  location: string;
  price: string;
  bedrooms: string;
}

interface PropertyFilterProps {
  onFilterChange: (filters: FilterState) => void;
}

const PropertyFilter: React.FC<PropertyFilterProps> = ({ onFilterChange }) => {
  const [filters, setFilters] = useState<FilterState>({
    type: 'any',
    location: 'any',
    price: 'any',
    bedrooms: 'any',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFilterChange(filters);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">Tipo de Operación</label>
          <select id="type" name="type" value={filters.type} onChange={handleChange} className="w-full p-2 border bg-white text-gray-900 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
            <option value="any">Cualquiera</option>
            <option value="Venta">Venta</option>
            <option value="Renta">Renta</option>
          </select>
        </div>
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Ubicación</label>
           <select id="location" name="location" value={filters.location} onChange={handleChange} className="w-full p-2 border bg-white text-gray-900 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
            <option value="any">Cualquier Ubicación</option>
            <option value="Chiclayo">Chiclayo</option>
            <option value="Lima">Lima</option>
          </select>
        </div>
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Rango de Precio</label>
          <select id="price" name="price" value={filters.price} onChange={handleChange} className="w-full p-2 border bg-white text-gray-900 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
            <option value="any">Cualquiera</option>
            <option value="0-50000">Hasta $50,000</option>
            <option value="50000-100000">$50,000 - $100,000</option>
            <option value="100000-9999999">$100,000+</option>
          </select>
        </div>
        <div>
          <label htmlFor="bedrooms" className="block text-sm font-medium text-gray-700 mb-1">Habitaciones</label>
          <select id="bedrooms" name="bedrooms" value={filters.bedrooms} onChange={handleChange} className="w-full p-2 border bg-white text-gray-900 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
            <option value="any">Cualquiera</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
          </select>
        </div>
        <button type="submit" className="w-full bg-blue-800 text-white p-2 rounded-md hover:bg-blue-900 transition-colors duration-300 font-semibold">
          Buscar
        </button>
      </form>
    </div>
  );
};

export default PropertyFilter;