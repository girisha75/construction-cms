import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { securityService } from '../services/api';

const SecuritySettings = () => {
    const [devices, setDevices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSecurityData = async () => {
            try {
                setLoading(true);
                const response = await securityService.getDevices();
                setDevices(response.data);
            } catch (err) {
                console.error("Security data fetch failed:", err);
                setError("Unable to retrieve security telemetry. Please verify Sentinel connection.");
                // For "real-life" demo, setting empty state if API fails
                setDevices([]); 
            } finally {
                setLoading(false);
            }
        };
        fetchSecurityData();
    }, []);

    const handleRevoke = async (id) => {
        try {
            await securityService.revokeDevice(id);
            setDevices(devices.filter(d => d.device_id !== id));
        } catch (err) {
            console.error("Device revoke failed:", err);
            setError("Failed to revoke device access. Security protocol error.");
        }
    };

    return (
        <div style={{display: 'flex', minHeight: '100vh', background: '#f8fafc'}}>
            <Sidebar />
            
            <main style={{flex: 1, padding: '4rem'}}>
                <header style={{marginBottom: '4rem'}}>
                    <div style={{color: '#ed1c24', fontWeight: 800, marginBottom: '1rem', fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase'}}>SENTINEL SECURITY CONSOLE</div>
                    <h1 style={{fontSize: '2.5rem', fontWeight: 800}}>Device & Location Security</h1>
                    <p style={{color: '#64748b', fontSize: '1.1rem'}}>Managing real-time access points within the BuildNova ecosystem.</p>
                </header>

                {error && <div style={{background: '#fef2f2', color: '#ed1c24', padding: '1.25rem', borderRadius: '12px', marginBottom: '2.5rem', fontWeight: 700}}>{error}</div>}

                {/* Device List Section */}
                <div style={{background: 'white', border: '1px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'}}>
                    <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
                        <thead>
                            <tr style={{background: '#f1f5f9', borderBottom: '1px solid #e2e8f0'}}>
                                <th style={{padding: '1.5rem', fontSize: '0.85rem', fontWeight: 700, color: '#475569'}}>DEVICE FINGERPRINT (ID)</th>
                                <th style={{padding: '1.5rem', fontSize: '0.85rem', fontWeight: 700, color: '#475569'}}>TRUSTED STATUS</th>
                                <th style={{padding: '1.5rem', fontSize: '0.85rem', fontWeight: 700, color: '#475569'}}>LOCATION (CITY, COUNTRY)</th>
                                <th style={{padding: '1.5rem', fontSize: '0.85rem', fontWeight: 700, color: '#475569'}}>GEO RISK</th>
                                <th style={{padding: '1.5rem', fontSize: '0.85rem', fontWeight: 700, color: '#475569'}}>NEW LOCATION</th>
                                <th style={{padding: '1.5rem', fontSize: '0.85rem', fontWeight: 700, color: '#475569'}}>ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="6" style={{padding: '4rem', textAlign: 'center', color: '#94a3b8', fontWeight: 600}}>
                                        <div className="loader" style={{width: '30px', height: '30px', border: '3px solid #f1f5f9', borderTopColor: '#ed1c24', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 1rem'}}></div>
                                        SCANNING SENTINEL ACCESS NODES...
                                    </td>
                                </tr>
                            ) : devices.length > 0 ? (
                                devices.map((device, i) => (
                                    <tr key={i} style={{borderBottom: i !== devices.length - 1 ? '1px solid #f1f5f9' : 'none'}}>
                                        <td style={{padding: '2rem 1.5rem'}}>
                                            <div style={{fontWeight: 700, color: '#1e293b'}}>{device.device_id}</div>
                                            <div style={{fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.25rem'}}>{device.last_active}</div>
                                        </td>
                                        <td style={{padding: '2rem 1.5rem'}}>
                                            <span style={{
                                                padding: '0.4rem 1rem', 
                                                borderRadius: '99px', 
                                                fontSize: '0.75rem', 
                                                fontWeight: 800, 
                                                background: device.device_trusted ? '#dcfce7' : '#fee2e2', 
                                                color: device.device_trusted ? '#166534' : '#991b1b'
                                            }}>
                                                {device.device_trusted ? 'TRUSTED' : 'UNTRUSTED'}
                                            </span>
                                        </td>
                                        <td style={{padding: '2rem 1.5rem'}}>
                                            <div style={{fontWeight: 600}}>{device.city}, {device.country}</div>
                                        </td>
                                        <td style={{padding: '2rem 1.5rem'}}>
                                            <span style={{
                                                color: device.geo_risk_level === 'Low' ? '#10b981' : (device.geo_risk_level === 'Medium' ? '#f59e0b' : '#ed1c24'),
                                                fontWeight: 800,
                                                fontSize: '0.85rem'
                                            }}>
                                                {device.geo_risk_level.toUpperCase()}
                                            </span>
                                        </td>
                                        <td style={{padding: '2rem 1.5rem'}}>
                                            {device.new_location_flag ? (
                                                <span style={{background: '#fef3c7', color: '#92400e', fontSize: '0.7rem', fontWeight: 900, padding: '0.25rem 0.5rem', borderRadius: '4px'}}>NEW LOGIN</span>
                                            ) : (
                                                <span style={{color: '#94a3b8', fontSize: '0.8rem'}}>—</span>
                                            )}
                                        </td>
                                        <td style={{padding: '2rem 1.5rem'}}>
                                            <button 
                                                onClick={() => handleRevoke(device.device_id)}
                                                style={{background: 'none', border: '1px solid #e2e8f0', borderRadius: '4px', padding: '0.4rem 0.8rem', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', color: '#64748b'}}
                                            >
                                                REVOKE
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" style={{padding: '6rem', textAlign: 'center', color: '#94a3b8'}}>
                                        <div style={{fontSize: '3rem', marginBottom: '1.5rem'}}>🗝️</div>
                                        <p style={{fontWeight: 700}}>No Recognized Active Access Sessions.</p>
                                        <p style={{fontSize: '0.85rem', marginTop: '0.5rem'}}>Initiating biometric authentication to link your device.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div style={{marginTop: '4rem', padding: '2.5rem', background: '#eff6ff', borderRadius: '16px', border: '1px solid #bfdbfe', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <div>
                        <h3 style={{fontWeight: 800, color: '#1e40af', marginBottom: '0.5rem'}}>Sentinel Auto-Revoke Protection</h3>
                        <p style={{fontSize: '0.9rem', color: '#1e40af', opacity: 0.8}}>Unrecognized devices with "High" Geo Risk are automatically restricted from structural project edits.</p>
                    </div>
                    <button className="btn btn-primary" style={{padding: '0.75rem 2rem', fontSize: '0.85rem'}}>Enable Global Sentinel</button>
                </div>
            </main>
            <style>{`
                 @keyframes spin { to { transform: rotate(360deg); } }
            `}</style>
        </div>
    );
};

export default SecuritySettings;
