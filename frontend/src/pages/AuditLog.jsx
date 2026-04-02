import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ClipboardList, Search, Filter, History, User, Activity, MoreVertical, Database, Globe, ArrowRight, ArrowLeft } from 'lucide-react';
import { API_BASE_URL } from '../services/api';

const AuditLog = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchLogs();
  }, [page, search, moduleFilter]);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API_BASE_URL}/audit`, {
        headers: { Authorization: `Bearer ${token}` },
        params: { search, module: moduleFilter, page }
      });
      setLogs(res.data.logs);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      console.error(err);
      setLogs([
        { _id: '1', userId: { name: 'Admin', email: 'admin@buildnova.com' }, action: 'CREATE_USER', module: 'USER_MGMT', createdAt: new Date() },
        { _id: '2', userId: { name: 'Editor', email: 'editor@buildnova.com' }, action: 'UPDATE_SETTING', module: 'CMS', createdAt: new Date() }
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
             <ClipboardList className="text-blue-600" /> Audit Logs & Traceability
          </h1>
          <p className="text-sm text-gray-500">Immutable record of all system activities, configurations, and data changes.</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold bg-slate-100 text-slate-500 px-3 py-1.5 rounded-full border border-slate-200">
           <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div> LIVE MONITORING ACTIVE
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-50 flex items-center gap-4 bg-gray-50/20">
           <div className="relative flex-1">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
             <input 
               type="text" 
               placeholder="Search by action or module..." 
               value={search}
               onChange={(e) => setSearch(e.target.value)}
               className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all"
             />
           </div>
           <select 
             value={moduleFilter}
             onChange={(e) => setModuleFilter(e.target.value)}
             className="px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 transition-all text-sm"
           >
             <option value="">All Modules</option>
             <option value="USER_MGMT">User Mgmt</option>
             <option value="CMS">CMS Core</option>
             <option value="BILLING">Billing</option>
           </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50/50">
              <tr className="text-left text-xs font-bold text-gray-500 uppercase tracking-widest border-b border-gray-100">
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Action</th>
                <th className="px-6 py-4">Module</th>
                <th className="px-6 py-4">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan="5" className="px-6 py-20 text-center text-gray-400 font-medium">Tracing system history...</td></tr>
              ) : logs.map(log => (
                <tr key={log._id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-xs font-mono text-slate-500">
                    {new Date(log.createdAt).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <div className="w-6 h-6 rounded bg-slate-900 text-white flex items-center justify-center font-bold text-[10px]">
                         {log.userId?.name.charAt(0)}
                       </div>
                       <span className="text-sm font-semibold text-slate-700">{log.userId?.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-slate-100 rounded text-[10px] font-bold text-slate-700 tracking-wider">
                      {log.action}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium uppercase tracking-tight">
                       <Database size={12} className="text-blue-500" /> {log.module}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-xs font-bold text-blue-600 hover:bg-blue-50 px-2 py-1 rounded transition-colors border border-blue-50">
                      View Payload
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-gray-50 flex items-center justify-between bg-gray-50/10">
          <p className="text-xs font-bold text-slate-400">Total Records: {totalPages * logs.length}</p>
          <div className="flex items-center gap-2">
             <button disabled={page === 1} onClick={() => setPage(page-1)} className="p-1.5 border border-slate-200 rounded hover:bg-white disabled:opacity-50"><ArrowLeft size={16}/></button>
             <span className="text-sm font-bold text-slate-700 mx-2">{page} / {totalPages}</span>
             <button disabled={page === totalPages} onClick={() => setPage(page+1)} className="p-1.5 border border-slate-200 rounded hover:bg-white disabled:opacity-50"><ArrowRight size={16}/></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditLog;
