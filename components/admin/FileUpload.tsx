import React, { useState, useRef, useEffect } from 'react';

interface FileUploadProps {
  onFileSelect: (file: File | null, url: string | null) => void;
  onUrlChange?: (url: string) => void;
  currentUrl?: string;
  label: string;
  accept?: string;
  maxSize?: number;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, onUrlChange, currentUrl, label, accept, maxSize }) => {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (currentUrl) {
      // Si la URL actual no es una URL completa, la construimos
      if (currentUrl.startsWith('/uploads')) {
        setPreviewUrl(`http://localhost:3001${currentUrl}`);
      } else {
        setPreviewUrl(currentUrl);
      }
    } else {
      setPreviewUrl(null);
    }
  }, [currentUrl]);

  const uploadFile = async (file: File) => {
    setLoading(true);
    setError(null);
    console.log('--- STARTING UPLOAD ---');
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch('http://localhost:3001/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Upload failed with status:', response.status, errorText);
        throw new Error(`Error al subir: ${errorText}`);
      }

      const data = await response.json();
      console.log('>>> SERVER RESPONSE:', JSON.stringify(data, null, 2));

      const serverUrl = data.url; // Esto es una URL relativa, ej: /uploads/image.jpg
      if (!serverUrl) {
        throw new Error('La respuesta del servidor no contiene una URL.');
      }

      // La URL de previsualización debe ser absoluta para que el navegador la muestre
      const fullPreviewUrl = `http://localhost:3001${serverUrl}`;
      console.log('>>> SETTING PREVIEW URL TO:', fullPreviewUrl);

      setPreviewUrl(fullPreviewUrl);
      
      // La URL que se pasa hacia arriba es la relativa para guardarla en la BD
      onFileSelect(file, serverUrl);
      if (onUrlChange) {
        onUrlChange(serverUrl);
      }

    } catch (err: any) {
      console.error('--- UPLOAD FAILED ---', err);
      const errorMessage = err.message || 'No se pudo subir el archivo. Por favor, verifica que el backend esté en funcionamiento e intenta de nuevo.';
      setError(errorMessage);
      onFileSelect(null, null);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      console.log('File selected:', files[0].name);
      uploadFile(files[0]);
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <div className="mt-1 flex items-center">
        <button
          type="button"
          onClick={openFileDialog}
          disabled={loading}
          className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          {loading ? 'Cargando...' : 'Seleccionar Archivo'}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileChange}
          className="hidden"
          accept={accept || 'image/*,video/*'}
        />
      </div>

      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

      {previewUrl && (
        <div className="mt-4">
          <p className="text-sm font-medium">Previsualización:</p>
          {previewUrl.match(/\.(mp4|webm|mov)$/i) ? (
            <video
              src={previewUrl}
              autoPlay
              loop
              muted
              playsInline
              className="mt-2 w-full h-auto max-w-xs border rounded-md"
            />
          ) : (
            <img
              src={previewUrl}
              alt="Previsualización"
              className="mt-2 w-full h-auto max-w-xs border rounded-md"
            />
          )}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
