import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const DeviceSecurity = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [selectedSite, setSelectedSite] = useState('HQ-01');
    const [searchQuery, setSearchQuery] = useState('');
    const [customMapQuery, setCustomMapQuery] = useState(null);

    // High-Precision Real-World Coordinate Mapping (Satellite Mode)
    const sites = [
        { id: 'HQ-01', name: "Project Hub HQ (SF)", risk: "Low", city: "San Francisco", country: "USA", coords: "37.7897,-122.3972" },
        { id: 'SITE-22', name: "Skyline Field Site (Oakland)", risk: "Low", city: "Oakland", country: "USA", coords: "37.8044,-122.2712" },
        { id: 'DIST-09', name: "NY Logistics Hub", risk: "Medium", city: "New York", country: "USA", coords: "40.7512,-73.9941" },
        { id: 'CUSTOM', name: "EXTERNAL CONSTRUCTION SITE", risk: "Medium", city: "Custom", country: "Global", coords: "" }
    ];

    const currentSite = sites.find(s => s.id === selectedSite);

    const handleSearch = (e) => {
        e.preventDefault();
        if (!searchQuery) return;
        setLoading(true);
        setSelectedSite('CUSTOM');
        setCustomMapQuery(searchQuery);
        setTimeout(() => setLoading(false), 800);
    };

    const getMapLink = () => {
        const query = (selectedSite === 'CUSTOM' && customMapQuery) ? customMapQuery : currentSite.coords;
        return `https://maps.google.com/maps?q=${query}&t=k&z=19&ie=UTF8&iwloc=&output=embed`;
    };

    return (
        <div style={{
            height: '100vh', 
            width: '100vw',
            background: '#020617', 
            position: 'relative',
            overflow: 'hidden',
            fontFamily: "'Outfit', sans-serif"
        }}>
            {/* 100% Full-Screen Satellite Map Background */}
            <div style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1}}>
                {loading ? (
                    <div style={{height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#020617', color: '#e11d48', fontWeight: 900, letterSpacing: '0.2em'}}>
                        🛰️ PULLING SATELLITE TELEMETRY...
                    </div>
                ) : (
                    <iframe 
                        width="100%" 
                        height="100%" 
                        frameBorder="0" 
                        style={{ border: 0 }} 
                        src={getMapLink()}
                        allowFullScreen
                        title="Structural Site Map"
                    ></iframe>
                )}
            </div>

            {/* Floating Top HUD Bar */}
            <div style={{
                position: 'absolute',
                top: '2rem',
                left: '2rem',
                right: '2rem',
                zIndex: 100,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div style={{
                    background: 'rgba(15, 23, 42, 0.95)', 
                    padding: '1rem 2rem', 
                    borderRadius: '16px', 
                    border: '1px solid #1e293b', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '1rem',
                    backdropFilter: 'blur(10px)',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                }}>
                    <div style={{width: '24px', height: '24px', background: '#e11d48', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 900, fontSize: '0.8rem'}}>B</div>
                    <span style={{fontWeight: 900, color: 'white', letterSpacing: '0.1em'}}>SENTINEL ORBITAL HUB</span>
                    <div style={{height: '20px', width: '1px', background: '#334155', margin: '0 1rem'}}></div>
                    
                    {/* Live Search Form */}
                    <form onSubmit={handleSearch} style={{display: 'flex', gap: '0.5rem', alignItems: 'center'}}>
                         <input 
                            type="text" 
                            placeholder="SEARCH PROJECT SITE (ADDRESS OR COORDS)" 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{
                                background: '#0f172a',
                                border: '1px solid #334155',
                                borderRadius: '8px',
                                padding: '0.5rem 1rem',
                                color: 'white',
                                fontSize: '0.75rem',
                                width: '300px',
                                outline: 'none'
                            }}
                         />
                         <button type="submit" style={{background: '#e11d48', border: 'none', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.7rem', fontWeight: 800, cursor: 'pointer'}}>LOCATE SITE</button>
                    </form>
                </div>

                <div style={{
                    background: 'rgba(15, 23, 42, 0.95)', 
                    padding: '1rem 2rem', 
                    borderRadius: '16px', 
                    border: '1px solid #1e293b', 
                    backdropFilter: 'blur(10px)',
                    color: 'white',
                    fontSize: '0.8rem',
                    fontWeight: 700
                }}>
                    LATENCY: 14ms • ENCRYPTED
                </div>
            </div>

            {/* Tactical Control Panel (Left Side) */}
            <div style={{
                position: 'absolute',
                top: '9rem',
                left: '2rem',
                width: '420px',
                zIndex: 100,
                animation: 'slideInLeft 0.6s ease'
            }}>
                <div style={{
                    background: 'rgba(15, 23, 42, 0.95)', 
                    padding: '3rem', 
                    borderRadius: '32px', 
                    border: '1px solid #334155',
                    backdropFilter: 'blur(12px)',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                }}>
                    <h2 style={{fontSize: '1.5rem', fontWeight: 900, color: 'white', marginBottom: '1.5rem'}}>Node Topology</h2>
                    
                    <div style={{marginBottom: '2.5rem'}}>
                        <label style={{fontSize: '0.65rem', fontWeight: 800, color: '#e11d48', marginBottom: '1rem', display: 'block', letterSpacing: '0.15em'}}>ACTIVE TOPOLOGY NODE</label>
                        <select 
                            value={selectedSite}
                            onChange={(e) => setSelectedSite(e.target.value)}
                            style={{
                                width: '100%', 
                                padding: '1.2rem', 
                                background: '#1e293b', 
                                border: '1px solid #334155', 
                                borderRadius: '12px', 
                                color: 'white', 
                                fontSize: '1rem', 
                                fontWeight: 800,
                                outline: 'none'
                            }}
                        >
                            {sites.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                    </div>

                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2.5rem'}}>
                        <div style={{background: '#1e293b', padding: '1.5rem', borderRadius: '16px', border: '1px solid #334155'}}>
                            <div style={{fontSize: '0.6rem', fontWeight: 800, color: '#94a3b8', marginBottom: '0.5rem'}}>NODE RISK</div>
                            <div style={{
                                fontWeight: 900, 
                                fontSize: '1rem',
                                color: selectedSite === 'CUSTOM' ? '#f59e0b' : (currentSite.risk === 'Low' ? '#10b981' : '#e11d48')
                            }}>{selectedSite === 'CUSTOM' ? 'EXTERNAL' : currentSite.risk.toUpperCase()}</div>
                        </div>
                        <div style={{background: '#1e293b', padding: '1.5rem', borderRadius: '16px', border: '1px solid #334155'}}>
                            <div style={{fontSize: '0.6rem', fontWeight: 800, color: '#94a3b8', marginBottom: '0.5rem'}}>SIGNAL TRUST</div>
                            <div style={{fontWeight: 900, fontSize: '1rem', color: '#10b981'}}>VALIDATED</div>
                        </div>
                    </div>

                    <div style={{padding: '1.5rem 0', borderTop: '1px solid #334155', marginBottom: '3rem'}}>
                        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '1rem', color: '#94a3b8'}}>
                            <span>Structural Scan:</span>
                            <span style={{color: 'white', fontWeight: 700}}>{selectedSite === 'CUSTOM' ? 'External Node' : currentSite.city}</span>
                        </div>
                        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#94a3b8'}}>
                            <span>Audit Checksum:</span>
                            <span style={{color: '#10b981', fontWeight: 700}}>PASS</span>
                        </div>
                    </div>

                    <button 
                        onClick={() => navigate('/session-logs-audit')}
                        className="btn btn-primary" 
                        style={{width: '100%', padding: '1.25rem', background: '#e11d48', borderRadius: '12px', fontWeight: 900, border: 'none', color: 'white', fontSize: '1rem', cursor: 'pointer'}}
                    >
                        CONFIRM SITE & AUDIT LOGS →
                    </button>
                    
                    <div style={{marginTop: '2rem', background: 'rgba(16, 185, 129, 0.1)', padding: '1rem', borderRadius: '8px', border: '1px solid #10b981', fontSize: '0.7rem', color: '#34d399', fontWeight: 600}}>
                         ✓ SAT-LINK: ACTIVE LOCK ON TARGET COORDINATES
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes slideInLeft { from { transform: translateX(-50px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
            `}</style>
        </div>
    );
};

export default DeviceSecurity;
