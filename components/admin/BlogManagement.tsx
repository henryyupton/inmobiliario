import React, { useState, useEffect } from 'react';
import FileUpload from './FileUpload';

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

interface BlogManagementProps {
  onSave?: (post: Partial<BlogPost>) => void;
  onUpdate?: (id: string, post: Partial<BlogPost>) => void;
  onDelete?: (id: string) => void;
}

const BlogManagement: React.FC<BlogManagementProps> = ({ onSave, onUpdate, onDelete }) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    excerpt: '',
    imageUrl: '',
    content: '',
    published: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('http://localhost:3001/api/content/blog-posts', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setPosts(data);
      } else if (response.status === 401) {
        setError('Sesión expirada. Por favor, inicia sesión de nuevo.');
        setTimeout(() => window.location.href = '/admin/login', 2000);
      } else {
        setError('Error al cargar los posts del blog');
      }
    } catch (error) {
      console.error('Failed to fetch blog posts:', error);
      setError('Error de conexión con el servidor');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNew = () => {
    setEditingPost(null);
    setFormData({
      title: '',
      author: '',
      excerpt: '',
      imageUrl: '',
      content: '',
      published: false
    });
    setShowForm(true);
  };

  const handleEdit = (post: BlogPost) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      author: post.author,
      excerpt: post.excerpt,
      imageUrl: post.imageUrl,
      content: post.content,
      published: post.published
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este post?')) {
      setLoading(true);
      try {
        const token = localStorage.getItem('adminToken');
        const response = await fetch(`http://localhost:3001/api/content/blog-posts/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          setPosts(posts.filter(post => post.id !== id));
          if (onDelete) onDelete(id);
          alert('Post eliminado exitosamente');
        } else if (response.status === 401) {
          setError('Sesión expirada. Por favor, inicia sesión de nuevo.');
          setTimeout(() => window.location.href = '/admin/login', 2000);
        } else {
          const errorData = await response.json();
          alert(`Error al eliminar el post: ${errorData.message}`);
        }
      } catch (error) {
        console.error('Error deleting post:', error);
        alert('Error al eliminar el post');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      let response;

      if (editingPost) {
        // Update existing post
        response = await fetch(`http://localhost:3001/api/content/blog-posts/${editingPost.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(formData)
        });

        if (response.ok) {
          const updatedPost = await response.json();
          setPosts(posts.map(post => post.id === editingPost.id ? updatedPost : post));
          if (onUpdate) onUpdate(editingPost.id, formData);
          alert('Post actualizado exitosamente');
        } else if (response.status === 401) {
          setError('Sesión expirada. Por favor, inicia sesión de nuevo.');
          setTimeout(() => window.location.href = '/admin/login', 2000);
          return;
        } else {
          const errorData = await response.json();
          alert(`Error al actualizar el post: ${errorData.message}`);
          return;
        }
      } else {
        // Create new post
        response = await fetch('http://localhost:3001/api/content/blog-posts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(formData)
        });

        if (response.ok) {
          const newPost = await response.json();
          setPosts([...posts, newPost]);
          if (onSave) onSave(formData);
          alert('Post creado exitosamente');
        } else if (response.status === 401) {
          setError('Sesión expirada. Por favor, inicia sesión de nuevo.');
          setTimeout(() => window.location.href = '/admin/login', 2000);
          return;
        } else {
          const errorData = await response.json();
          alert(`Error al crear el post: ${errorData.message}`);
          return;
        }
      }

      // Reset form and close
      setFormData({
        title: '',
        author: '',
        excerpt: '',
        imageUrl: '',
        content: '',
        published: false
      });
      setShowForm(false);
      setEditingPost(null);
    } catch (error) {
      console.error('Error saving post:', error);
      alert('Error de conexión con el servidor');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingPost(null);
  };

  const handleInputChange = (field: keyof typeof formData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white shadow rounded-lg p-6">
      {error && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}
      
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Gestión de Blog</h2>
        <button
          onClick={handleCreateNew}
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          + Nuevo Post
        </button>
      </div>

      {loading && (
        <div className="flex justify-center mb-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      )}

      {showForm && (
        <div className="mb-6 border rounded-lg p-4 bg-gray-50">
          <h3 className="text-lg font-medium mb-4">
            {editingPost ? 'Editar Post' : 'Crear Nuevo Post'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Título *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Título del post"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Autor *
              </label>
              <input
                type="text"
                value={formData.author}
                onChange={(e) => handleInputChange('author', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Nombre del autor"
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <FileUpload
              label="Imagen del Post"
              currentUrl={formData.imageUrl || ''}
              onFileSelect={(file, previewUrl) => {
                handleInputChange('imageUrl', previewUrl || '');
              }}
              onUrlChange={(url) => {
                handleInputChange('imageUrl', url);
              }}
              accept="image/*,video/*"
              maxSize={5}
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Extracto *
            </label>
            <textarea
              value={formData.excerpt}
              onChange={(e) => handleInputChange('excerpt', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Un breve resumen del post..."
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contenido *
            </label>
            <div className="border border-gray-300 rounded-md">
              <div className="flex items-center justify-between p-2 border-b border-gray-300 bg-gray-50">
                <div className="flex space-x-2">
                  <button
                    type="button"
                    className="px-2 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100"
                    onClick={() => {
                      const textarea = document.querySelector('textarea[name="content"]') as HTMLTextAreaElement;
                      if (textarea) {
                        const start = textarea.selectionStart;
                        const end = textarea.selectionEnd;
                        const text = textarea.value;
                        const before = text.substring(0, start);
                        const after = text.substring(end);
                        textarea.value = before + '**' + text.substring(start, end) + '**' + after;
                        textarea.focus();
                        textarea.setSelectionRange(start + 2, end + 2);
                      }
                    }}
                  >
                    **B**
                  </button>
                  <button
                    type="button"
                    className="px-2 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100"
                    onClick={() => {
                      const textarea = document.querySelector('textarea[name="content"]') as HTMLTextAreaElement;
                      if (textarea) {
                        const start = textarea.selectionStart;
                        const end = textarea.selectionEnd;
                        const text = textarea.value;
                        const before = text.substring(0, start);
                        const after = text.substring(end);
                        textarea.value = before + '*' + text.substring(start, end) + '*' + after;
                        textarea.focus();
                        textarea.setSelectionRange(start + 1, end + 1);
                      }
                    }}
                  >
                    *I*
                  </button>
                  <button
                    type="button"
                    className="px-2 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100"
                    onClick={() => {
                      const textarea = document.querySelector('textarea[name="content"]') as HTMLTextAreaElement;
                      if (textarea) {
                        const start = textarea.selectionStart;
                        const end = textarea.selectionEnd;
                        const text = textarea.value;
                        const before = text.substring(0, start);
                        const after = text.substring(end);
                        textarea.value = before + '\n\n' + text.substring(start, end) + '\n\n' + after;
                        textarea.focus();
                        textarea.setSelectionRange(start + 2, end + 2);
                      }
                    }}
                  >
                    Párrafo
                  </button>
                </div>
              </div>
              <textarea
                name="content"
                value={formData.content}
                onChange={(e) => handleInputChange('content', e.target.value)}
                rows={10}
                className="w-full px-3 py-2 text-sm focus:outline-none resize-none"
                placeholder="Escribe el contenido del post aquí..."
                required
              />
            </div>
          </div>

          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              id="published"
              checked={formData.published}
              onChange={(e) => handleInputChange('published', e.target.checked)}
              className="mr-2"
            />
            <label htmlFor="published" className="text-sm font-medium text-gray-700">
              Publicar este post
            </label>
          </div>

          <div className="flex justify-end space-x-3">
            <button
              onClick={handleCancel}
              disabled={loading}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Guardando...' : (editingPost ? 'Actualizar Post' : 'Crear Post')}
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {posts.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No hay posts de blog. Crea tu primer post haciendo clic en "Nuevo Post".
          </div>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{post.title}</h3>
                    {post.published && (
                      <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                        Publicado
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    Por {post.author} • {formatDate(post.createdAt)}
                  </p>
                  <p className="text-gray-700 mb-3">{post.excerpt}</p>
                  {post.imageUrl && (
                    <div className="mb-3">
                      <img 
                        src={`http://localhost:3001${post.imageUrl}`} 
                        alt={post.title} 
                        className="w-32 h-20 object-cover rounded-md"
                      />
                    </div>
                  )}
                </div>
                <div className="flex space-x-2 ml-4">
                  <button
                    onClick={() => handleEdit(post)}
                    disabled={loading}
                    className="px-3 py-1 text-sm text-blue-600 hover:text-blue-800 border border-blue-300 rounded hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(post.id)}
                    disabled={loading}
                    className="px-3 py-1 text-sm text-red-600 hover:text-red-800 border border-red-300 rounded hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default BlogManagement;