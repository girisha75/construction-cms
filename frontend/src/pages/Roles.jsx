import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Shield, Plus, ShieldCheck, ShieldAlert, MoreVertical, Edit, Trash, Lock, Unlock, Check } from 'lucide-react';
import { API_BASE_URL } from '../services/api';

const Roles = () => {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API_BASE_URL}/roles`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRoles(res.data);
    } catch (err) {
      console.error(err);
      setRoles([
        { _id: '1', name: 'Admin', description: 'Full system access', isSystem: true, permissions: [{ module: 'All', actions: ['*'] }] },
        { _id: '2', name: 'Editor', description: 'Can edit content but not settings', isSystem: false, permissions: [{ module: 'CMS', actions: ['create', 'update'] }] }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
             <ShieldCheck className="text-blue-600" /> Role-Based Access Control
          </h1>
          <p className="text-sm text-gray-500">Define user roles and their granular permissions across all 40 modules.</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold shadow-md transition-all active:scale-95">
          <Plus size={18} /> Define New Role
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
           <div className="col-span-full py-20 text-center text-gray-400">Loading roles...</div>
        ) : roles.map(role => (
          <div key={role._id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group flex flex-col">
            <div className="p-6 border-b border-gray-50">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg ${role.isSystem ? 'bg-blue-50 text-blue-600' : 'bg-slate-50 text-slate-600'}`}>
                   {role.isSystem ? <Lock size={20}/> : <Unlock size={20}/>}
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="p-1 hover:bg-gray-100 rounded text-blue-600"><Edit size={16}/></button>
                   <button className="p-1 hover:bg-gray-100 rounded text-red-600"><Trash size={16}/></button>
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">{role.name}</h3>
              <p className="text-xs text-gray-500 mb-4 line-clamp-2">{role.description || 'No description provided.'}</p>
              {role.isSystem && <span className="text-[10px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded uppercase tracking-wider">System Default</span>}
            </div>
            
            <div className="p-6 flex-1 bg-gray-50/30">
               <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Permissions Preview</h4>
               <div className="space-y-2">
                  {role.permissions.slice(0, 3).map((p, i) => (
                    <div key={i} className="flex items-center justify-between text-xs p-2 bg-white rounded border border-gray-100">
                       <span className="font-semibold text-gray-700">{p.module}</span>
                       <div className="flex gap-1">
                          {p.actions.map(a => (
                            <span key={a} className="px-1.5 py-0.5 bg-slate-100 rounded text-[9px] font-bold text-slate-500 uppercase">{a === '*' ? 'Full' : a}</span>
                          ))}
                       </div>
                    </div>
                  ))}
                  {role.permissions.length > 3 && <p className="text-[10px] text-gray-400 text-center mt-2 italic">+ {role.permissions.length - 3} more modules</p>}
               </div>
            </div>

            <div className="p-4 border-t border-gray-50 bg-white rounded-b-xl">
               <button className="w-full py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-blue-100">
                 Manage Permissions
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Roles;
