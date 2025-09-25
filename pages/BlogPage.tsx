import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { BlogPost } from '../types';

const BlogPage: React.FC = () => {
    const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchBlogPosts = async () => {
            try {
                const response = await fetch('http://localhost:3001/api/content/blog-posts');
                if (response.ok) {
                    const data = await response.json();
                    setBlogPosts(data);
                } else {
                    setError('Failed to fetch blog posts');
                }
            } catch (error) {
                setError('Failed to connect to the server');
            } finally {
                setLoading(false);
            }
        };
        fetchBlogPosts();
    }, []);

    if (loading) {
        return (
            <div className="text-center py-20 min-h-screen container mx-auto px-6">
                <h1 className="text-3xl font-bold text-gray-800">Cargando publicaciones del blog...</h1>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-20 min-h-screen container mx-auto px-6">
                <h1 className="text-3xl font-bold text-red-600">Error: {error}</h1>
                <p className="mt-4 text-gray-600">No se pudieron cargar las publicaciones del blog.</p>
            </div>
        );
    }

    return (
        <div>
            <div className="bg-blue-800 text-white py-12 text-center">
                <h1 className="text-4xl font-bold">Blog Inmobiliario</h1>
                <p className="mt-2 text-lg">Noticias, consejos y tendencias del mercado de bienes raíces.</p>
            </div>
            <div className="container mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map(post => (
                        <div key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col group">
                           <Link to={`/blog?id=${post.id}`} className="block">
                                <img src={post.imageUrl} alt={`Imagen para el artículo ${post.title}`} className="w-full h-56 object-cover" />
                            </Link>
                            <div className="p-6 flex flex-col flex-grow">
                                <p className="text-sm text-gray-500 mb-2">{post.date} &bull; por {post.author}</p>
                                <h2 className="text-xl font-semibold mb-3 flex-grow group-hover:text-blue-800 transition-colors">
                                   <Link to={`/blog?id=${post.id}`}>{post.title}</Link>
                                </h2>
                                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                                <div className="mt-auto">
                                    <Link to={`/blog?id=${post.id}`} className="font-semibold text-blue-800 hover:text-yellow-500 transition-colors">
                                        Leer artículo completo →
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BlogPage;