import React, { useState, useEffect } from 'react';

const PrivacyPolicyPage: React.FC = () => {
    const [policyContent, setPolicyContent] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchPolicy = async () => {
            try {
                const response = await fetch('http://localhost:3001/api/content/privacy-policy');
                if (response.ok) {
                    const data = await response.json();
                    setPolicyContent(data.content);
                } else {
                    setError('Failed to fetch privacy policy');
                }
            } catch (error) {
                setError('Failed to connect to the server');
            } finally {
                setLoading(false);
            }
        };
        fetchPolicy();
    }, []);

    if (loading) {
        return (
            <div className="text-center py-20 min-h-screen container mx-auto px-6">
                <h1 className="text-3xl font-bold text-gray-800">Cargando políticas de privacidad...</h1>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-20 min-h-screen container mx-auto px-6">
                <h1 className="text-3xl font-bold text-red-600">Error: {error}</h1>
                <p className="mt-4 text-gray-600">No se pudo cargar la política de privacidad.</p>
            </div>
        );
    }

    return (
        <div>
            <div className="bg-blue-800 text-white py-12 text-center">
                <h1 className="text-4xl font-bold">Políticas de Privacidad</h1>
                <p className="mt-2 text-lg">Tu confianza y seguridad son nuestra prioridad.</p>
            </div>
            <div className="container mx-auto px-6 py-16">
                <div className="bg-white p-8 md:p-12 rounded-lg shadow-lg max-w-4xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-700">
                        {policyContent ? (
                            <div dangerouslySetInnerHTML={{ __html: policyContent }} />
                        ) : (
                            <p>No hay contenido de política de privacidad disponible.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicyPage;