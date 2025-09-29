import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { SiteSettings as SiteSettingsType } from '../types';

interface SiteSettings extends SiteSettingsType {}

interface SiteSettingsContextType {
  siteSettings: SiteSettings | null;
  loading: boolean;
  error: string | null;
  isRefreshing: boolean;
  refreshSettings: () => Promise<void>;
  saveSettings: (partialSettings: Partial<SiteSettings>) => Promise<void>;
  saveSettingsQuiet: (partialSettings: Partial<SiteSettings>) => Promise<any>;
}

const SiteSettingsContext = createContext<SiteSettingsContextType | undefined>(undefined);

export const useSiteSettings = () => {
  const context = useContext(SiteSettingsContext);
  if (context === undefined) {
    throw new Error('useSiteSettings must be used within a SiteSettingsProvider');
  }
  return context;
};

interface SiteSettingsProviderProps {
  children: ReactNode;
}

export const SiteSettingsProvider: React.FC<SiteSettingsProviderProps> = ({ children }) => {
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchSettings = async () => {
    if (isRefreshing) return;
    
    try {
      setIsRefreshing(true);
      setLoading(true);
      setError(null);
      console.log('=== FETCHING SITE SETTINGS FROM CONTEXT ===');
      
      const response = await fetch('http://localhost:3001/api/content/settings');
      console.log('Fetch response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('Settings data fetched successfully:', JSON.stringify(data, null, 2));
        setSiteSettings(data);
      } else {
        const errorData = await response.json();
        console.error('Failed to fetch settings:', errorData);
        setError(errorData.message || 'Failed to fetch settings');
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
      // No mostrar error de conexión inmediatamente para evitar spam en consola
      if (!error.message?.includes('ECONNREFUSED')) {
        setError('Backend server not available. Please start the backend server.');
      }
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  const saveSettings = async (partialSettings: Partial<SiteSettings>) => {
    if (isRefreshing) {
      console.warn('Save operation aborted: a refresh is already in progress.');
      return;
    }
    
    try {
      setIsRefreshing(true);
      setError(null);
      console.log('=== SAVING SITE SETTINGS FROM CONTEXT ===');
      console.log('Settings data to save (raw):', JSON.stringify(partialSettings, null, 2));
      
      const response = await fetch('http://localhost:3001/api/content/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(partialSettings), // Enviar el objeto directamente
      });

      console.log('Save response status:', response.status);
      
      if (response.ok) {
        console.log('Save successful. NOT refreshing settings to avoid infinite loop...');
        // No refrescar automáticamente para evitar bucles infinitos
        // Los componentes que llaman a saveSettings manejarán su propia actualización
        return response.json(); // Devolver los datos guardados
      } else {
        const errorData = await response.json();
        console.error('Save failed:', errorData);
        throw new Error(errorData.message || 'Failed to save settings');
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to connect to the server. Please check if the backend is running.';
      setError(errorMessage);
      throw error; // Re-lanzar el error para que el componente que llama pueda manejarlo
    } finally {
      setIsRefreshing(false);
    }
  };

  // Nueva función para guardar sin efectos secundarios
  const saveSettingsQuiet = async (partialSettings: Partial<SiteSettings>) => {
    try {
      const response = await fetch('http://localhost:3001/api/content/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(partialSettings),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to save settings');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error saving settings quietly:', error);
      throw error;
    }
  };

  useEffect(() => {
    // Cargar datos automáticamente cuando el componente se monta
    // Esto asegura que los datos se carguen al entrar a la configuración
    console.log('SiteSettingsContext initialized. Loading settings...');
    fetchSettings();
  }, []);

  const value: SiteSettingsContextType = {
    siteSettings,
    loading,
    error,
    isRefreshing,
    refreshSettings: fetchSettings,
    saveSettings,
    saveSettingsQuiet,
  };

  return (
    <SiteSettingsContext.Provider value={value}>
      {children}
    </SiteSettingsContext.Provider>
  );
};