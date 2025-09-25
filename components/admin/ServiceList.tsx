import React from 'react';

interface Service {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
}

interface ServiceListProps {
  services: Service[];
  onEdit: (service: Service) => void;
  onDelete: (id: string) => void;
}

const ServiceList: React.FC<ServiceListProps> = ({ services, onEdit, onDelete }) => {
  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-lg">
      <ul className="divide-y divide-gray-200">
        {services.length === 0 ? (
          <li className="px-4 py-4 sm:px-6 text-gray-500">No hay servicios disponibles.</li>
        ) : (
          services.map((service) => (
            <li key={service.id} className="px-4 py-4 sm:px-6 flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-indigo-600 truncate">{service.title}</p>
                <p className="mt-1 text-sm text-gray-500">{service.description}</p>
                {service.imageUrl && (
                  <img src={service.imageUrl} alt={service.title} className="mt-2 h-16 w-16 object-cover rounded-md" />
                )}
              </div>
              <div className="ml-4 flex-shrink-0 flex space-x-2">
                <button
                  onClick={() => onEdit(service)}
                  className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-yellow-500 hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
                >
                  Editar
                </button>
                <button
                  onClick={() => onDelete(service.id)}
                  className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default ServiceList;
