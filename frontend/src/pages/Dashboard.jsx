import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Users, UserCheck, Zap, TrendingUp, Activity, BarChart3, 
  ArrowUpRight, ArrowDownRight, Clock, Shield, Bell, 
  Calendar, MoreHorizontal, Database, Globe
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie } from 'recharts';
import { API_BASE_URL } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API_BASE_URL}/dashboard/stats`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(res.data);
    } catch (err) {
      console.error(err);
      // Fallback data for preview
      setStats({
        summary: { totalUsers: 1248, activeUsers: 842, growth: '+12%', sessions: 3542 },
        recentActivity: [],
        roleDistribution: [{ _id: 'Admin', count: 5 }, { _id: 'User', count: 1243 }]
      });
    } finally {
      setLoading(false);
    }
  };

  const chartData = [
    { name: 'Mon', users: 400, sessions: 2400 },
    { name: 'Tue', users: 300, sessions: 1398 },
    { name: 'Wed', users: 200, sessions: 9800 },
    { name: 'Thu', users: 278, sessions: 3908 },
    { name: 'Fri', users: 189, sessions: 4800 },
    { name: 'Sat', users: 239, sessions: 3800 },
    { name: 'Sun', users: 349, sessions: 4300 },
  ];

  if (loading) return <div className="flex items-center justify-center p-20 text-gray-500">Loading Dashboard...</div>;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">System Overview</h1>
          <p className="text-slate-500 mt-1">Real-time performance and user metrics across all 40 modules.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm text-sm font-semibold text-slate-700">
            <Calendar size={16} /> April 2, 2026
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-bold shadow-md shadow-blue-200 transition-all active:scale-95">
            Export Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Users', value: stats.summary.totalUsers, icon: Users, color: 'blue', growth: '+12.5%', isUp: true },
          { label: 'Active Sessions', value: stats.summary.sessions, icon: Zap, color: 'amber', growth: '+4.2%', isUp: true },
          { label: 'Success Rate', value: '99.8%', icon: UserCheck, color: 'emerald', growth: '-0.1%', isUp: false },
          { label: 'Real-time Traffic', value: '142', icon: Activity, color: 'purple', growth: '+18.2%', isUp: true }
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl bg-${item.color}-50 text-${item.color}-600 group-hover:scale-110 transition-transform`}>
                <item.icon size={24} />
              </div>
              <div className={`flex items-center text-xs font-bold ${item.isUp ? 'text-emerald-600' : 'text-rose-600'}`}>
                {item.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {item.growth}
              </div>
            </div>
            <h3 className="text-slate-500 text-sm font-medium mb-1">{item.label}</h3>
            <p className="text-2xl font-extrabold text-slate-900">{item.value.toLocaleString()}</p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
              <BarChart3 size={20} className="text-blue-600" /> Usage Analytics
            </h3>
            <div className="flex gap-2">
              <button className="text-xs font-bold px-3 py-1 rounded-full bg-slate-900 text-white">Daily</button>
              <button className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-600">Weekly</button>
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff'}}
                  itemStyle={{color: '#fff'}}
                />
                <Area type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorUsers)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-900 text-lg mb-8 flex items-center gap-2">
            <Database size={20} className="text-blue-600" /> Role Distribution
          </h3>
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.roleDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {stats.roleDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#3b82f6', '#10b981', '#f59e0b', '#ef4444'][index % 4]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 space-y-3">
             {stats.roleDistribution.map((role, i) => (
               <div key={i} className="flex items-center justify-between">
                 <div className="flex items-center gap-2">
                   <div className={`w-3 h-3 rounded-full bg-${['blue', 'emerald', 'amber', 'rose'][i % 4]}-500`}></div>
                   <span className="text-sm font-medium text-slate-600">{role._id}</span>
                 </div>
                 <span className="text-sm font-bold text-slate-900">{role.count}</span>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Activity Section */}
      <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            <Clock size={20} className="text-blue-600" /> Live Activity Feed
          </h3>
          <button className="text-blue-600 font-bold text-sm hover:underline">View All Logs</button>
        </div>
        <div className="space-y-6">
          {stats.recentActivity.length === 0 ? (
             <div className="text-center py-10 text-slate-400">No recent activity detected.</div>
          ) : stats.recentActivity.map((log, i) => (
            <div key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
              <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                {log.userId?.name?.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-bold text-slate-900">{log.userId?.name} <span className="font-normal text-slate-500">performed</span> {log.action}</p>
                  <span className="text-xs text-slate-400 font-medium">2m ago</span>
                </div>
                <p className="text-xs text-slate-500 bg-slate-100 inline-block px-2 py-0.5 rounded uppercase tracking-wider">{log.module}</p>
              </div>
              <button className="text-slate-400 hover:text-slate-600 p-1"><MoreHorizontal size={18}/></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
