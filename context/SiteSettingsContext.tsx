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
      setError('Failed to connect to the server');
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
        console.log('Save successful. Refreshing settings to sync state...');
        // Después de un guardado exitoso, refrescar los datos desde la fuente de verdad (backend)
        await fetchSettings(); 
      } else {
        const errorData = await response.json();
        console.error('Save failed:', errorData);
        throw new Error(errorData.message || 'Failed to save settings');
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to connect to the server';
      setError(errorMessage);
      throw error; // Re-lanzar el error para que el componente que llama pueda manejarlo
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const value: SiteSettingsContextType = {
    siteSettings,
    loading,
    error,
    isRefreshing,
    refreshSettings: fetchSettings,
    saveSettings,
  };

  return (
    <SiteSettingsContext.Provider value={value}>
      {children}
    </SiteSettingsContext.Provider>
  );
};