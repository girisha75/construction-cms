import React, { useState } from 'react';
import { useCms } from '../contexts/CmsContext.jsx';
import { cmsService } from '../services/api.js';

const SiteSettings = () => {
  const { siteSettings, updateSettings } = useCms();
  const [formData, setFormData] = useState(siteSettings || {});

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateSettings(formData);
      alert('Settings updated!');
    } catch (error) {
      alert('Error updating');
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Site Settings</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label>Site Name</label>
          <input 
            type="text" 
            value={formData.siteName || ''} 
            onChange={(e) => setFormData({...formData, siteName: e.target.value})}
            className="w-full p-2 border rounded"
          />
        </div>
        <div>
          <label>Theme Color</label>
          <input 
            type="color" 
            value={formData.themeColor || '#3b82f6'} 
            onChange={(e) => setFormData({...formData, themeColor: e.target.value})}
            className="w-32 h-12 p-1 border rounded"
          />
        </div>
        <button type="submit" className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600">
          Save Changes
        </button>
      </form>
      
      <style jsx>{`
        :global(body) {
          --theme-color: ${formData.themeColor || '#3b82f6'};
        }
      `}</style>
    </div>
  );
};

export default SiteSettings;

