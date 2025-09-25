import React, { useState, useEffect } from 'react';
import ServiceList from '../../components/admin/ServiceList';
import ServiceForm from '../../components/admin/ServiceForm';
import { useAuth } from '../../context/AuthContext';

interface Service {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
}

const ServiceManagementPage: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const { isAuthenticated } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const API_BASE_URL = 'http://localhost:3001/api'; // Ensure this matches your backend URL
  const token = localStorage.getItem('adminToken');

  // Debug: Verificar autenticación
  console.log('=== ServiceManagementPage Debug ===');
  console.log('Token exists:', !!token);
  console.log('Is authenticated:', isAuthenticated);

  const fetchServices = async () => {
    setLoading(true);
    setError(null);
    console.log('=== Fetching Services ===');
    console.log('API URL:', `${API_BASE_URL}/content/services`);
    console.log('Token present:', !!token);
    
    try {
      const response = await fetch(`${API_BASE_URL}/content/services`);
      console.log('Response status:', response.status);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      console.log('Services fetched:', data);
      setServices(data);
    } catch (err: any) {
      console.error("Failed to fetch services:", err);
      setError(err.message || "Error fetching services.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleSaveService = async (service: Omit<Service, 'id'>) => {
    setError(null);
    if (!isAuthenticated) {
      setError("Authentication is required. Please log in.");
      return;
    }

    try {
      const method = editingService ? 'PUT' : 'POST';
      const url = editingService ? `${API_BASE_URL}/content/services/${editingService.id}` : `${API_BASE_URL}/content/services`;
      
      // Debug: Log de operación de guardado
      console.log('=== Saving Service ===');
      console.log('Method:', method);
      console.log('URL:', url);
      console.log('Service data:', service);
      console.log('Token present:', !!token);

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(service),
      });

      console.log('Response status:', response.status);
      
      if (!response.ok) {
        const errorData = await response.json();
        console.error('Error response:', errorData);
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log('Service saved successfully:', result);
      
      setEditingService(null);
      fetchServices(); // Refresh the list
    } catch (err: any) {
      console.error("Failed to save service:", err);
      setError(err.message || "Error saving service.");
    }
  };

  const handleDeleteService = async (id: string) => {
    setError(null);
    if (!isAuthenticated) {
      setError("Authentication is required. Please log in.");
      return;
    }

    if (!window.confirm('Are you sure you want to delete this service?')) {
      return;
    }

    try {
      // Debug: Log de operación de eliminación
      console.log('=== Deleting Service ===');
      console.log('Service ID:', id);
      console.log('Token present:', !!token);

      const response = await fetch(`${API_BASE_URL}/content/services/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      console.log('Delete response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Delete error response:', errorData);
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      console.log('Service deleted successfully');
      fetchServices(); // Refresh the list
    } catch (err: any) {
      console.error("Failed to delete service:", err);
      setError(err.message || "Error deleting service.");
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Gestión de Servicios</h1>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">{error}</div>}
      {loading && <div className="text-blue-500">Cargando servicios...</div>}

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">{editingService ? 'Editar Servicio' : 'Añadir Nuevo Servicio'}</h2>
        <ServiceForm
          initialData={editingService}
          onSave={handleSaveService}
          onCancel={() => setEditingService(null)}
        />
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-2">Servicios Existentes</h2>
        <ServiceList
          services={services}
          onEdit={setEditingService}
          onDelete={handleDeleteService}
        />
      </div>
    </div>
  );
};

export default ServiceManagementPage;
