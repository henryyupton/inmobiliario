import React, { useState, useEffect } from 'react';

const AboutPageForm: React.FC = () => {
  const [formData, setFormData] = useState({
    aboutMission: '',
    aboutVision: '',
    aboutHistory: '',
    aboutHeaderImageUrl: '',
    aboutHistoryImageUrl: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/content/settings');
        if (response.ok) {
          const data = await response.json();
          setFormData({
            aboutMission: data.aboutMission || '',
            aboutVision: data.aboutVision || '',
            aboutHistory: data.aboutHistory || '',
            aboutHeaderImageUrl: data.aboutHeaderImageUrl || '',
            aboutHistoryImageUrl: data.aboutHistoryImageUrl || '',
          });
        } else {
          setError('Failed to fetch settings');
        }
      } catch (error) {
        setError('Failed to connect to the server');
      }
    };
    fetchSettings();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: keyof typeof formData) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadError('');

    const imageFormData = new FormData();
    imageFormData.append('image', file);

    try {
      const response = await fetch('http://localhost:3001/api/upload', {
        method: 'POST',
        body: imageFormData,
      });

      if (response.ok) {
        const imageUrl = await response.text();
        setFormData((prev) => ({ ...prev, [fieldName]: imageUrl }));
      } else {
        const errorText = await response.text();
        setUploadError(errorText || 'Image upload failed');
      }
    } catch (error) {
      setUploadError('Failed to connect to upload server');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const response = await fetch('http://localhost:3001/api/content/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess('"Sobre Nosotros" page content updated successfully!');
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to update settings');
      }
    } catch (error) {
      setError('Failed to connect to the server');
    }
  };

  return (
    <div className="container mx-auto p-4 mt-8">
      <h2 className="text-2xl font-bold mb-4">Editar Página "Sobre Nosotros"</h2>
      {error && <div className="text-red-500 mb-4">{error}</div>}
      {success && <div className="text-green-500 mb-4">{success}</div>}
      {uploadError && <div className="text-red-500 mb-4">{uploadError}</div>}
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md space-y-6">
        
        {/* Text Fields */}
        <div>
          <label htmlFor="aboutMission" className="block text-sm font-medium text-gray-700">Misión</label>
          <textarea id="aboutMission" name="aboutMission" value={formData.aboutMission} onChange={handleChange} rows={4} className="w-full mt-1 border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Introduce la misión de la empresa" />
        </div>
        <div>
          <label htmlFor="aboutVision" className="block text-sm font-medium text-gray-700">Visión</label>
          <textarea id="aboutVision" name="aboutVision" value={formData.aboutVision} onChange={handleChange} rows={4} className="w-full mt-1 border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Introduce la visión de la empresa" />
        </div>
        <div>
          <label htmlFor="aboutHistory" className="block text-sm font-medium text-gray-700">Nuestra Historia</label>
          <textarea id="aboutHistory" name="aboutHistory" value={formData.aboutHistory} onChange={handleChange} rows={8} className="w-full mt-1 border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Introduce la historia de la empresa" />
        </div>

        {/* Image Uploads */}
        <div className="border-t pt-6">
          <label htmlFor="aboutHeaderImageUrl" className="block text-sm font-medium text-gray-700">Imagen de Cabecera</label>
          <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'aboutHeaderImageUrl')} className="w-full mt-1" />
          {formData.aboutHeaderImageUrl && <img src={`http://localhost:3001${formData.aboutHeaderImageUrl}`} alt="Preview" className="mt-2 h-20 rounded"/>}
        </div>

        <div className="border-t pt-6">
          <label htmlFor="aboutHistoryImageUrl" className="block text-sm font-medium text-gray-700">Imagen de Sección "Historia"</label>
          <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'aboutHistoryImageUrl')} className="w-full mt-1" />
          {formData.aboutHistoryImageUrl && <img src={`http://localhost:3001${formData.aboutHistoryImageUrl}`} alt="Preview" className="mt-2 h-20 rounded"/>}
        </div>

        <div className="flex justify-end border-t pt-6">
          <button type="submit" className="px-4 py-2 font-semibold text-white bg-blue-800 rounded-md hover:bg-blue-900" disabled={uploading}>
            {uploading ? 'Subiendo imagen...' : 'Guardar Cambios'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AboutPageForm;