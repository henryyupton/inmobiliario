import React, { useState, useEffect } from 'react';
import { TeamMember } from '../../types';
import FileUpload from './FileUpload';

interface TeamMemberFormProps {
  member?: TeamMember; // Optional, for editing existing member
  onSave: () => void; // Callback after saving
  onCancel: () => void; // Callback to cancel form
}

const TeamMemberForm: React.FC<TeamMemberFormProps> = ({ member, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Partial<TeamMember>>({
    name: '',
    role: '',
    order: 0,
    imageUrl: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (member) {
      setFormData(member);
    }
  }, [member]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (url: string | null) => {
    if (url) {
      setFormData((prev) => ({ ...prev, imageUrl: url }));
      setSuccess('Image uploaded successfully!');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const method = member ? 'PUT' : 'POST';
    const url = member ? `http://localhost:3001/api/team/${member.id}` : 'http://localhost:3001/api/team';

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess('Team member saved successfully!');
        onSave(); // Call callback to refresh list
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to save team member');
      }
    } catch (error) {
      setError('Failed to connect to the server');
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">{member ? 'Editar Miembro' : 'Añadir Nuevo Miembro'}</h2>
        {error && <div className="text-red-500 mb-4">{error}</div>}
        {success && <div className="text-green-500 mb-4">{success}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nombre</label>
            <input type="text" id="name" name="name" value={formData.name || ''} onChange={handleChange} className="w-full mt-1 border border-gray-300 p-2 rounded-md" required />
          </div>
          <div>
            <label htmlFor="role" className="block text-sm font-medium text-gray-700">Rol</label>
            <input type="text" id="role" name="role" value={formData.role || ''} onChange={handleChange} className="w-full mt-1 border border-gray-300 p-2 rounded-md" required />
          </div>
          <div>
            <label htmlFor="order" className="block text-sm font-medium text-gray-700">Orden (para mostrar)</label>
            <input type="number" id="order" name="order" value={formData.order || 0} onChange={handleChange} className="w-full mt-1 border border-gray-300 p-2 rounded-md" />
          </div>
          <div>
            <FileUpload
              label="Imagen de Perfil"
              currentUrl={formData.imageUrl || ''}
              onFileSelect={(file, url) => handleImageUpload(url)}
              accept="image/*"
            />
            {uploading && <p className="text-blue-500">Subiendo imagen...</p>}
          </div>
          <div className="flex justify-end space-x-2">
            <button type="button" onClick={onCancel} className="px-4 py-2 font-semibold text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">
              Cancelar
            </button>
            <button type="submit" className="px-4 py-2 font-semibold text-white bg-blue-800 rounded-md hover:bg-blue-900" disabled={uploading}>
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TeamMemberForm;
