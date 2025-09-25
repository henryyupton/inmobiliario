import React, { useState, useEffect } from 'react';
import axios from 'axios';

const HomePageForm = () => {
  const [formData, setFormData] = useState({
    homeTitle: '',
    homeSubtitle: '',
    homeBackgroundUrl: '',
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await axios.get('/api/content/settings');
        if (response.data) {
          setFormData({
            homeTitle: response.data.homeTitle || '',
            homeSubtitle: response.data.homeSubtitle || '',
            homeBackgroundUrl: response.data.homeBackgroundUrl || '',
          });
        }
      } catch (error) {
        console.error('Error fetching settings:', error);
        setMessage('Error al cargar la configuración.');
      }
    };

    fetchSettings();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    try {
      const token = localStorage.getItem('token');
      await axios.put('/api/content/settings', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage('¡Configuración de la página de inicio actualizada con éxito!');
    } catch (error) {
      console.error('Error updating settings:', error);
      setMessage('Error al actualizar la configuración. Por favor, inténtelo de nuevo.');
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Gestionar Página de Inicio</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="homeTitle" className="block text-gray-700 font-semibold mb-2">Título Principal</label>
          <input
            type="text"
            id="homeTitle"
            name="homeTitle"
            value={formData.homeTitle}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="homeSubtitle" className="block text-gray-700 font-semibold mb-2">Subtítulo</label>
          <input
            type="text"
            id="homeSubtitle"
            name="homeSubtitle"
            value={formData.homeSubtitle}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="mb-6">
          <label htmlFor="homeBackgroundUrl" className="block text-gray-700 font-semibold mb-2">URL de Imagen/Video de Fondo</label>
          <input
            type="text"
            id="homeBackgroundUrl"
            name="homeBackgroundUrl"
            value={formData.homeBackgroundUrl}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300"
        >
          Guardar Cambios
        </button>
      </form>
      {message && (
        <p className={`mt-4 text-center ${message.includes('Error') ? 'text-red-500' : 'text-green-500'}`}>
          {message}
        </p>
      )}
    </div>
  );
};

export default HomePageForm;
