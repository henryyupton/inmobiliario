import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Property } from '../../types';
import FileUpload from '../../components/admin/FileUpload';

const PropertyFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [property, setProperty] = useState<Partial<Property>>({
    title: '',
    type: 'Venta',
    price: 0,
    location: '',
    city: '',
    bedrooms: 0,
    bathrooms: 0,
    area: 0,
    mainImage: '',
    images: '',
    description: '',
    featured: false,
    apartmentFeatures: '',
    buildingFeatures: '',
  });
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const isEditing = Boolean(id);

  useEffect(() => {
    if (isEditing) {
      const fetchProperty = async () => {
        try {
          const response = await fetch(`http://localhost:3001/api/content/properties/${id}`);
          if (response.ok) {
            const data = await response.json();
            setProperty(data);
          } else {
            setError('Failed to fetch property');
          }
        } catch (error) {
          console.error('Error fetching property:', error);
          setError('Failed to connect to the server. Please check if the backend is running.');
        }
      };
      fetchProperty();
    }
  }, [id, isEditing]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setProperty((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleImageUpload = (url: string, fieldName: keyof Property) => {
    setProperty((prev) => {
      if (fieldName === 'images') {
        const currentImages = prev.images ? String(prev.images).split(',').filter(Boolean) : [];
        const updatedImages = [...currentImages, url].join(',');
        return { ...prev, images: updatedImages };
      } else {
        return { ...prev, [fieldName]: url };
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = isEditing ? `/api/content/properties/${id}` : '/api/content/properties';
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(property),
      });

      if (response.ok) {
        navigate('/admin/dashboard');
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to save property');
      }
    } catch (error) {
      console.error('Error saving property:', error);
      setError('Failed to connect to the server. Please check if the backend is running.');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">{isEditing ? 'Editar Propiedad' : 'Agregar Propiedad'}</h2>
      {error && <div className="text-red-500 mb-4">{error}</div>}
      {uploadError && <div className="text-red-500 mb-4">{uploadError}</div>}
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">Título</label>
          <input type="text" id="title" name="title" value={property.title || ''} onChange={handleChange} placeholder="Ingrese el título de la propiedad" className="w-full mt-1 border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900" />
        </div>
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700">Tipo</label>
          <select id="type" name="type" value={property.type || 'Venta'} onChange={handleChange} className="w-full mt-1 border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900">
            <option value="Venta">Venta</option>
            <option value="Alquiler">Alquiler</option>
          </select>
        </div>
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-700">Precio</label>
          <input type="number" id="price" name="price" value={property.price || 0} onChange={handleChange} placeholder="Ingrese el precio" className="w-full mt-1 border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900" />
        </div>
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700">Ubicación</label>
          <input type="text" id="location" name="location" value={property.location || ''} onChange={handleChange} placeholder="Ingrese la ubicación" className="w-full mt-1 border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900" />
        </div>
        <div>
          <label htmlFor="city" className="block text-sm font-medium text-gray-700">Ciudad</label>
          <input type="text" id="city" name="city" value={property.city || ''} onChange={handleChange} placeholder="Ingrese la ciudad" className="w-full mt-1 border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900" />
        </div>
        <div>
          <label htmlFor="bedrooms" className="block text-sm font-medium text-gray-700">Habitaciones</label>
          <input type="number" id="bedrooms" name="bedrooms" value={property.bedrooms || 0} onChange={handleChange} placeholder="Ingrese el número de habitaciones" className="w-full mt-1 border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900" />
        </div>
        <div>
          <label htmlFor="bathrooms" className="block text-sm font-medium text-gray-700">Baños</label>
          <input type="number" id="bathrooms" name="bathrooms" value={property.bathrooms || 0} onChange={handleChange} placeholder="Ingrese el número de baños" className="w-full mt-1 border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900" />
        </div>
        <div>
          <label htmlFor="area" className="block text-sm font-medium text-gray-700">Área (m²)</label>
          <input type="number" id="area" name="area" value={property.area || 0} onChange={handleChange} placeholder="Ingrese el área en m²" className="w-full mt-1 border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900" />
        </div>
        <div className="md:col-span-2">
          <FileUpload
            label="Imagen Principal"
            currentUrl={property.mainImage || ''}
            onFileSelect={(file, url) => {
              if (url) {
                handleImageUpload(url, 'mainImage');
              }
            }}
          />
          {uploading && <p>Subiendo imagen principal...</p>}
        </div>
        <div className="md:col-span-2">
          <FileUpload
            label="Imágenes Adicionales"
            currentUrl=""
            onFileSelect={(file, url) => {
              if (url) {
                handleImageUpload(url, 'images');
              }
            }}
          />
          {uploading && <p>Subiendo imágenes adicionales...</p>}
          <div className="mt-2 flex flex-wrap gap-2">
  {property.images &&
    property.images
      .split(',')
      .filter(Boolean)
      .map((imgUrl, index) => (
        <div key={index} className="relative">
          <img
            src={`${imgUrl.trim()}`}
            alt={`Imagen Adicional ${index + 1}`}
            className="h-20 w-20 object-cover rounded"
          />
        </div>
      ))}
</div>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">Descripción</label>
          <textarea id="description" name="description" value={property.description || ''} onChange={handleChange} placeholder="Ingrese la descripción de la propiedad" className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900" rows={5}></textarea>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="apartmentFeatures" className="block text-sm font-medium text-gray-700">Características del Apartamento</label>
          <textarea id="apartmentFeatures" name="apartmentFeatures" value={property.apartmentFeatures || ''} onChange={handleChange} placeholder="Ingrese las características del apartamento separadas por comas" className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900" rows={3}></textarea>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="buildingFeatures" className="block text-sm font-medium text-gray-700">Características del Edificio</label>
          <textarea id="buildingFeatures" name="buildingFeatures" value={property.buildingFeatures || ''} onChange={handleChange} placeholder="Ingrese las características del edificio separadas por comas" className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900" rows={3}></textarea>
        </div>
        <div className="flex items-center">
          <input type="checkbox" id="featured" name="featured" checked={property.featured || false} onChange={handleChange} className="h-4 w-4 text-blue-600 border-gray-300 rounded" />
          <label htmlFor="featured" className="ml-2 block text-sm text-gray-900">Propiedad Destacada</label>
        </div>
        <div className="md:col-span-2 flex justify-end">
          <button type="button" onClick={() => navigate('/admin/dashboard')} className="mr-4 px-4 py-2">Cancelar</button>
          <button type="submit" className="px-4 py-2 font-semibold text-white bg-blue-800 rounded-md hover:bg-blue-900">
            {uploading ? 'Subiendo...' : (isEditing ? 'Actualizar' : 'Crear')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PropertyFormPage;