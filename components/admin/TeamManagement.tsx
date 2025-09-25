import React, { useState, useEffect } from 'react';
import { TeamMember } from '../../types';
import TeamMemberForm from './TeamMemberForm'; // Import the form component

const TeamManagement: React.FC = () => {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false); // State to control form modal visibility
  const [editingMember, setEditingMember] = useState<TeamMember | undefined>(undefined); // State to hold member being edited

  const fetchTeamMembers = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:3001/api/team');
      if (response.ok) {
        const data = await response.json();
        setTeamMembers(data);
      } else {
        setError('Failed to fetch team members');
      }
    } catch (error) {
      setError('Failed to connect to the server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeamMembers();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this team member?')) {
      return;
    }
    try {
      const response = await fetch(`http://localhost:3001/api/team/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        fetchTeamMembers(); // Refresh the list
      } else {
        setError('Failed to delete team member');
      }
    } catch (error) {
      setError('Failed to connect to the server');
    }
  };

  const handleAddClick = () => {
    setEditingMember(undefined); // Clear any previous editing state
    setShowForm(true);
  };

  const handleEditClick = (member: TeamMember) => {
    setEditingMember(member);
    setShowForm(true);
  };

  const handleFormSave = () => {
    setShowForm(false);
    fetchTeamMembers(); // Refresh the list after save
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingMember(undefined);
  };

  if (loading) {
    return <div className="text-center py-8">Cargando miembros del equipo...</div>;
  }

  if (error) {
    return <div className="text-red-500 text-center py-8">Error: {error}</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header Mejorado */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Gestión de Equipo</h2>
          <p className="text-gray-600">Administra los miembros de tu equipo</p>
        </div>
        <button
          onClick={handleAddClick}
          className="group relative overflow-hidden px-6 py-3 font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg hover:from-indigo-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transform transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
        >
          <span className="relative z-10">Añadir Nuevo Miembro</span>
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
        </button>
      </div>

      {/* Estadísticas del Equipo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-4 rounded-xl border border-indigo-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Miembros</p>
              <p className="text-2xl font-bold text-indigo-600">{teamMembers.length}</p>
            </div>
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Mi Activos</p>
              <p className="text-2xl font-bold text-green-600">{teamMembers.length}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Última Actualización</p>
              <p className="text-lg font-bold text-purple-600">Hoy</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Grid de Miembros del Equipo Mejorado */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
        {teamMembers.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No hay miembros del equipo</h3>
            <p className="text-gray-500 mb-6">¡Añade el primer miembro de tu equipo!</p>
            <button
              onClick={handleAddClick}
              className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-lg hover:from-indigo-700 hover:to-blue-700 transition-all duration-300"
            >
              Añadir Miembro
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, index) => (
              <div
                key={member.id}
                className="group relative bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-lg border border-gray-200 overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                {/* Fondo decorativo */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-full opacity-50"></div>
                
                {/* Contenido principal */}
                <div className="relative z-10 p-6 text-center">
                  {/* Avatar con efecto hover */}
                  <div className="relative inline-block mb-4">
                    <img
                      src={`http://localhost:3001${member.imageUrl}`}
                      alt={member.name}
                      className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg transform transition-all duration-300 group-hover:scale-110"
                    />
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white">
                      {member.order}
                    </div>
                  </div>
                  
                  {/* Información del miembro */}
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">{member.name}</h3>
                  <p className="text-gray-600 mb-3 group-hover:text-indigo-500 transition-colors">{member.role}</p>
                  
                  {/* Badge de orden */}
                  <div className="inline-flex items-center px-3 py-1 bg-gradient-to-r from-indigo-100 to-blue-100 text-indigo-700 text-xs font-medium rounded-full mb-4">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    Orden: {member.order}
                  </div>
                  
                  {/* Botones de acción */}
                  <div className="flex justify-center space-x-2">
                    <button
                      onClick={() => handleEditClick(member)}
                      className="group relative p-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-110"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-200"></div>
                    </button>
                    <button
                      onClick={() => handleDelete(member.id)}
                      className="group relative p-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover:from-red-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-110"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-200"></div>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal del formulario */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in-up">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 transform transition-all duration-300 scale-95 animate-scale-in">
            <TeamMemberForm
              member={editingMember}
              onSave={handleFormSave}
              onCancel={handleFormCancel}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamManagement;