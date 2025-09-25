import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BlogManagement from '../../components/admin/BlogManagement';

interface BlogPost {
  id: string;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  imageUrl: string;
  content: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

const BlogManagementPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar autenticación
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    setLoading(false);
  }, [navigate]);

  const handleCreatePost = async (postData: Partial<BlogPost>) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('http://localhost:3001/api/content/blog-posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(postData)
      });

      if (response.ok) {
        alert('Post creado exitosamente');
        window.location.reload(); // Recargar para ver el nuevo post
      } else {
        const error = await response.json();
        alert(`Error al crear el post: ${error.message}`);
      }
    } catch (error) {
      console.error('Error creating post:', error);
      alert('Error al crear el post');
    }
  };

  const handleUpdatePost = async (id: string, postData: Partial<BlogPost>) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://localhost:3001/api/content/blog-posts/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(postData)
      });

      if (response.ok) {
        alert('Post actualizado exitosamente');
        window.location.reload(); // Recargar para ver los cambios
      } else {
        const error = await response.json();
        alert(`Error al actualizar el post: ${error.message}`);
      }
    } catch (error) {
      console.error('Error updating post:', error);
      alert('Error al actualizar el post');
    }
  };

  const handleDeletePost = async (id: string) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://localhost:3001/api/content/blog-posts/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        alert('Post eliminado exitosamente');
        window.location.reload(); // Recargar para actualizar la lista
      } else {
        const error = await response.json();
        alert(`Error al eliminar el post: ${error.message}`);
      }
    } catch (error) {
      console.error('Error deleting post:', error);
      alert('Error al eliminar el post');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Botón de regreso */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/admin/dashboard')}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
            </svg>
            Volver al Dashboard
          </button>
        </div>

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Blog</h1>
          <p className="text-gray-600 mt-2">
            Crea, edita y gestiona los posts de tu blog.
          </p>
        </div>

        <BlogManagement
          onSave={handleCreatePost}
          onUpdate={handleUpdatePost}
          onDelete={handleDeletePost}
        />
      </div>
    </div>
  );
};

export default BlogManagementPage;