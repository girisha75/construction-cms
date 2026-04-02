import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { projectService } from '../services/api';
import { 
    Search, Filter, Download, MoreVertical, 
    ArrowUpRight, Clock, Shield, Globe, 
    LayoutGrid, List as ListIcon, Maximize2, ExternalLink
} from 'lucide-react';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('table'); // 'table' or 'grid'

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await projectService.getAll();
                setProjects(response.data);
            } catch (err) {
                console.error("Failed to fetch projects:", err);
                setProjects([]);
            } finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);

    const formatCurrency = (val) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(val);
    };

    const StatusBadge = ({ status }) => {
        const styles = {
            'OnTrack': { bg: '#ecfdf5', color: '#10b981', border: '#d1fae5' },
            'Delay': { bg: '#fffbeb', color: '#f59e0b', border: '#fef3c7' },
            'Critical': { bg: '#fef2f2', color: '#ef4444', border: '#fee2e2' }
        };
        const s = styles[status] || { bg: '#f8fafc', color: '#64748b', border: '#e2e8f0' };
        return (
            <span style={{padding: '0.4rem 0.8rem', background: s.bg, color: s.color, border: `1px solid ${s.border}`, borderRadius: '8px', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em'}}>
                {status}
            </span>
        );
    };

    const RiskBadge = ({ level }) => {
        const colors = { 'Low': '#10b981', 'Medium': '#f59e0b', 'High': '#ef4444' };
        return (
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', fontWeight: 700, color: '#475569'}}>
                <div style={{width: '6px', height: '6px', background: colors[level] || '#cbd5e1', borderRadius: '50%'}}></div>
                {level}
            </div>
        );
    };

    return (
        <div style={{display: 'flex', minHeight: '100vh', background: '#f8fafc'}}>
            <Sidebar />
            <main style={{flex: 1, padding: '3.5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem'}}>
                
                {/* HEADER LAYER */}
                <header style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
                    <div>
                        <div style={{color: '#ed1c24', fontWeight: 900, fontSize: '0.7rem', letterSpacing: '0.2rem', marginBottom: '0.75rem', textTransform: 'uppercase'}}>Global Asset Hub</div>
                        <h1 style={{fontSize: '2.5rem', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em'}}>Project Master Registry</h1>
                        <p style={{color: '#64748b', fontSize: '1rem', marginTop: '0.5rem'}}>Master list of all architectural nodes, financial caps, and structural progress across the BuildNova network.</p>
                    </div>
                    <div style={{display: 'flex', gap: '1rem'}}>
                        <button style={{padding: '0.8rem 1.5rem', background: 'white', border: '1px solid #e2e8f0', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700, fontSize: '0.85rem', color: '#1e293b', cursor: 'pointer'}} className="hover-lift">
                            <Download size={18} /> Export CSV
                        </button>
                        <button style={{padding: '0.8rem 2rem', background: '#ed1c24', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 900, fontSize: '0.85rem', cursor: 'pointer', boxShadow: '0 10px 15px -3px rgba(237, 28, 36, 0.2)'}} className="hover-lift">
                            + Initialize Project
                        </button>
                    </div>
                </header>

                {/* FILTER & TOOLBAR LAYER */}
                <div style={{padding: '1.5rem', background: 'white', borderRadius: '24px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <div style={{display: 'flex', gap: '1.25rem', alignItems: 'center'}}>
                        <div style={{position: 'relative'}}>
                            <Search style={{position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8'}} size={18} />
                            <input type="text" placeholder="Search projects by code, name, id..." style={{padding: '0.8rem 1rem 0.8rem 3.5rem', borderRadius: '12px', border: '1px solid #f1f5f9', background: '#f8fafc', fontSize: '0.9rem', width: '400px', outline: 'none', fontWeight: 600}} />
                        </div>
                        <button style={{padding: '0.8rem 1.25rem', background: 'white', border: '1px solid #e2e8f0', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700, fontSize: '0.85rem', color: '#64748b'}}>
                            <Filter size={16} /> Advanced Filters
                        </button>
                    </div>
                    <div style={{display: 'flex', background: '#f1f5f9', padding: '0.4rem', borderRadius: '12px', gap: '0.25rem'}}>
                        <button onClick={() => setViewMode('table')} style={{padding: '0.5rem 1rem', borderRadius: '8px', border: 'none', background: viewMode === 'table' ? 'white' : 'transparent', color: viewMode === 'table' ? '#ed1c24' : '#64748b', cursor: 'pointer', boxShadow: viewMode === 'table' ? '0 4px 6px -1px rgba(0,0,0,0.05)' : 'none', fontWeight: 800}}>
                            <ListIcon size={18} />
                        </button>
                        <button onClick={() => setViewMode('grid')} style={{padding: '0.5rem 1rem', borderRadius: '8px', border: 'none', background: viewMode === 'grid' ? 'white' : 'transparent', color: viewMode === 'grid' ? '#ed1c24' : '#64748b', cursor: 'pointer', boxShadow: viewMode === 'grid' ? '0 4px 6px -1px rgba(0,0,0,0.05)' : 'none', fontWeight: 800}}>
                            <LayoutGrid size={18} />
                        </button>
                    </div>
                </div>

                {/* PROJECT REGISTRY LAYER (TABLE) */}
                <div style={{background: 'white', borderRadius: '32px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)'}}>
                    <div style={{overflowX: 'auto'}}>
                        <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
                            <thead>
                                <tr style={{background: '#f8fafc', borderBottom: '1px solid #e2e8f0'}}>
                                    {[
                                        'PROJECT_ID', 'OWNER_ID', 'PROJECT_CODE', 'PROJECT_NAME', 
                                        'PROJECT_TYPE', 'COUNTRY', 'CITY', 'PROGRESS_%', 
                                        'APPROVED_BUDGET', 'ACTUAL_SPEND', 'SCHEDULE_STATUS', 
                                        'RISK_LEVEL', 'LAST_UPDATED', 'ACTION'
                                    ].map((col) => (
                                        <th key={col} style={{padding: '1.25rem 2rem', fontSize: '0.65rem', fontWeight: 900, color: '#94a3b8', letterSpacing: '0.1em', whiteSpace: 'nowrap'}}>{col}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="13" style={{padding: '6rem', textAlign: 'center', color: '#94a3b8', fontWeight: 700}}>
                                            <div style={{width: '40px', height: '40px', border: '4px solid #f1f5f9', borderTopColor: '#ed1c24', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 1.5rem'}}></div>
                                            SYNCHRONIZING STRUCTURAL LEDGER...
                                        </td>
                                    </tr>
                                ) : projects.length === 0 ? (
                                    <tr>
                                        <td colSpan="13" style={{padding: '6rem', textAlign: 'center', color: '#94a3b8', fontWeight: 700}}>
                                            NO PROJECTS FOUND IN THE CURRENT TOPOLOGY.
                                        </td>
                                    </tr>
                                ) : projects.map((p) => (
                                    <tr key={p.id} style={{borderBottom: '1px solid #f1f5f9', transition: 'all 0.2s'}} className="table-row-hover">
                                        <td style={{padding: '1.5rem 2rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 700, fontFamily: 'monospace'}}>#{p.Project_ID?.slice(0, 8)}...</td>
                                        <td style={{padding: '1.5rem 2rem', fontSize: '0.8rem', color: '#1e293b', fontWeight: 800}}>{p.owner_id || 'MASTER'}</td>
                                        <td style={{padding: '1.5rem 2rem', fontSize: '0.8rem', color: '#ed1c24', fontWeight: 900}}>{p.Project_Code}</td>
                                        <td style={{padding: '1.5rem 2rem', minWidth: '200px', fontSize: '0.9rem', fontWeight: 800, color: '#0f172a'}}>{p.Project_Name}</td>
                                        <td style={{padding: '1.5rem 2rem', fontSize: '0.8rem', color: '#1e293b', fontWeight: 700}}>{p.Project_Type}</td>
                                        <td style={{padding: '1.5rem 2rem', fontSize: '0.8rem', color: '#1e293b', fontWeight: 700}}>{p.Country}</td>
                                        <td style={{padding: '1.5rem 2rem', fontSize: '0.8rem', color: '#1e293b', fontWeight: 700}}>{p.City}</td>
                                        <td style={{padding: '1.5rem 2rem'}}>
                                            <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                                                <div style={{flex: 1, width: '40px', height: '6px', background: '#f1f5f9', borderRadius: '10px', overflow: 'hidden'}}>
                                                    <div style={{width: `${p.Progress_Percentage}%`, height: '100%', background: '#ed1c24'}}></div>
                                                </div>
                                                <span style={{fontSize: '0.75rem', fontWeight: 800, color: '#1e293b'}}>{p.Progress_Percentage}%</span>
                                            </div>
                                        </td>
                                        <td style={{padding: '1.5rem 2rem', fontSize: '0.85rem', fontWeight: 800, color: '#1e293b'}}>{formatCurrency(p.Approved_Budget)}</td>
                                        <td style={{padding: '1.5rem 2rem', fontSize: '0.85rem', fontWeight: 700, color: '#ef4444'}}>{formatCurrency(p.Actual_Spend)}</td>
                                        <td style={{padding: '1.5rem 2rem'}}><StatusBadge status={p.Schedule_Status} /></td>
                                        <td style={{padding: '1.5rem 2rem'}}><RiskBadge level={p.Risk_Level} /></td>
                                        <td style={{padding: '1.5rem 2rem', fontSize: '0.75rem', color: '#64748b', fontWeight: 700}}>
                                            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', whiteSpace: 'nowrap'}}>
                                                <Clock size={14} /> {p.Last_Updated ? new Date(p.Last_Updated).toLocaleDateString() : 'N/A'}
                                            </div>
                                        </td>
                                        <td style={{padding: '1.5rem 2rem'}}>
                                            <button style={{padding: '0.5rem', border: 'none', background: 'transparent', color: '#94a3b8', cursor: 'pointer'}}>
                                                <Maximize2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </main>
            <style>{`
                @keyframes spin { to { transform: rotate(360deg); } }
                .table-row-hover:hover {
                    background: #fdfdfd;
                    box-shadow: inset 4px 0 0 #ed1c24;
                }
                .hover-lift:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
                    transition: all 0.2s;
                }
            `}</style>
        </div>
    );
};

export default Projects;
