import React, { createContext, useContext, useEffect, useState } from 'react';
import { cmsService } from '../services/api.js';

const CmsContext = createContext();

export const useCms = () => {
  const context = useContext(CmsContext);
  if (!context) throw new Error('useCms must be used within CmsProvider');
  return context;
};

export const CmsProvider = ({ children }) => {
  const [siteSettings, setSiteSettings] = useState({});
const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await cmsService.getSettings();
      setSiteSettings(res.data || {});
      setError(null);
    } catch (error) {
      console.error('CMS load error:', error);
      setError('CMS unavailable (start backend: cd backend && npm start)');
      // Fallback
      setSiteSettings({
        siteName: 'CMS Owner',
        themeColor: '#3b82f6'
      });
    } finally {
      setLoading(false);
    }
  };

  const updateSettings = async (updates) => {
    const res = await cmsService.updateSettings(updates);
    setSiteSettings(res.data);
    return res.data;
  };

  return (
    <CmsContext.Provider value={{ siteSettings, loading, updateSettings, fetchSettings }}>
      {children}
    </CmsContext.Provider>
  );
};

