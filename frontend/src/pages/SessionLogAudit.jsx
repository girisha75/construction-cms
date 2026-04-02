import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SessionLogAudit = () => {
    const navigate = useNavigate();
    const [emergencyEnabled, setEmergencyEnabled] = useState(true);

    const sessions = [
        { id: "TK-902-BX", owner: "u-990-uuid", start: "08:00 AM", status: "Active", risk: "Low" },
        { id: "TK-445-CY", owner: "u-990-uuid", start: "Yesterday", status: "Revoked", risk: "Low" }
    ];

    const emergencyLogs = [
        { id: 455903212, pin: true, time: "11:22 AM", action: "Structural Override: Gate Release" }
    ];

    return (
        <div style={{
            minHeight: '100vh', 
            background: '#020617', 
            display: 'flex', 
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: '6rem',
            color: 'white'
        }}>
            <div style={{display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem'}}>
                <div style={{width: '32px', height: '32px', background: '#ed1c24', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 900}}>B</div>
                <span style={{fontSize: '1.25rem', fontWeight: 800, letterSpacing: '0.1em'}}>SENTINEL AUDIT TRAIL</span>
            </div>

            <div style={{width: '100%', maxWidth: '750px', textAlign: 'center'}}>
                <h2 style={{fontSize: '2rem', fontWeight: 800, marginBottom: '1rem'}}>Identity & Override Review</h2>
                <p style={{color: '#64748b', marginBottom: '4rem'}}>Review active session tokens and manage emergency structural override status.</p>

                {/* Session Table */}
                <div className="glass" style={{background: 'rgba(15, 23, 42, 0.95)', padding: '3.5rem', borderRadius: '32px', border: '1px solid #1e293b', textAlign: 'left', marginBottom: '3rem', backdropFilter: 'blur(10px)'}}>
                    <h3 style={{fontSize: '1.25rem', fontWeight: 900, marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                         <span>SESSION MANAGEMENT</span>
                         <span style={{fontSize: '0.7rem', color: '#64748b', letterSpacing: '0.1em'}}>OWNER_ID: u-990-uuid</span>
                    </h3>
                    {sessions.map((s, i) => (
                        <div key={i} style={{padding: '1.5rem', background: '#1e293b', borderRadius: '16px', marginBottom: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #334155'}}>
                             <div>
                                 <div style={{fontWeight: 800, fontSize: '0.95rem', color: '#f1f5f9'}}>{s.id}</div>
                                 <div style={{fontSize: '0.8rem', color: '#94a3b8', marginTop: '0.25rem'}}>{s.start} • {s.status.toUpperCase()}</div>
                             </div>
                             <button style={{background: 'none', border: '1px solid #334155', color: '#94a3b8', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 800, cursor: 'pointer', transition: 'all 0.2s'}}>TERMINATE</button>
                        </div>
                    ))}
                </div>

                {/* Emergency Table with Global Switch */}
                <div className="glass" style={{
                    background: emergencyEnabled ? 'rgba(69, 10, 10, 0.4)' : 'rgba(15, 23, 42, 0.95)', 
                    padding: '3.5rem', 
                    borderRadius: '32px', 
                    border: emergencyEnabled ? '1px solid #991b1b' : '1px solid #334155', 
                    textAlign: 'left', 
                    marginBottom: '5rem',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                }}>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem'}}>
                        <div>
                            <h3 style={{fontSize: '1.25rem', fontWeight: 900, color: emergencyEnabled ? '#fca5a5' : '#64748b'}}>EMERGENCY ACCESS LOG</h3>
                            <p style={{fontSize: '0.8rem', color: emergencyEnabled ? '#ef4444' : '#475569', marginTop: '0.50rem', fontWeight: 700}}>
                                {emergencyEnabled ? '🔴 SENTINEL OVERRIDE: ACTIVE' : '⚪ SENTINEL OVERRIDE: DISABLED'}
                            </p>
                        </div>
                        
                        {/* THE ENABLE/DISABLE BUTTON (TOGGLE) */}
                        <div 
                            onClick={() => setEmergencyEnabled(!emergencyEnabled)}
                            style={{
                                width: '70px', 
                                height: '36px', 
                                background: emergencyEnabled ? '#e11d48' : '#334155', 
                                borderRadius: '18px', 
                                padding: '4px',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                display: 'flex',
                                alignItems: 'center',
                                border: '1px solid #451a1a'
                            }}
                        >
                            <div style={{
                                width: '28px', 
                                height: '28px', 
                                background: 'white', 
                                borderRadius: '50%', 
                                transform: emergencyEnabled ? 'translateX(34px)' : 'translateX(0)',
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                boxShadow: '0 0 10px rgba(0,0,0,0.5)'
                            }}></div>
                        </div>
                    </div>

                    {emergencyLogs.map((log, i) => (
                        <div key={i} style={{
                            padding: '2rem', 
                            background: emergencyEnabled ? '#450a0a' : '#1e293b', 
                            borderRadius: '20px', 
                            border: `1px solid ${emergencyEnabled ? '#991b1b' : '#334155'}`,
                            opacity: emergencyEnabled ? 1 : 0.4
                        }}>
                             <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1rem'}}>
                                 <span style={{fontWeight: 900, fontSize: '0.9rem', color: emergencyEnabled ? 'white' : '#64748b'}}>LOG_ID: #{log.id}</span>
                                 <span style={{fontSize: '0.75rem', color: emergencyEnabled ? '#fca5a5' : '#475569'}}>{log.time}</span>
                             </div>
                             <div style={{fontSize: '0.9rem', color: emergencyEnabled ? '#fca5a5' : '#475569', lineHeight: 1.6}}>{log.action}</div>
                             <div style={{marginTop: '1.5rem', display: 'flex', gap: '1.5rem', fontSize: '0.75rem', fontWeight: 900}}>
                                 <span style={{color: emergencyEnabled ? '#ef4444' : '#475569'}}>PIN_USED: TRUE</span>
                                 <span style={{color: emergencyEnabled ? '#ef4444' : '#475569'}}>RISK_LEVEL: HIGH</span>
                             </div>
                        </div>
                    ))}
                    {!emergencyEnabled && <p style={{marginTop: '2rem', color: '#64748b', fontSize: '0.85rem', textAlign: 'center', fontWeight: 800}}>⚠ MASTER OVERRIDE SYSTEM DEACTIVATED BY OWNER.</p>}
                </div>

                <div style={{display: 'flex', gap: '2rem'}}>
                    <button className="btn btn-secondary" style={{flex: 1, padding: '1.4rem', borderRadius: '16px', color: '#94a3b8', border: '1px solid #1e293b', fontWeight: 800}}>Export Full Audit</button>
                    <button 
                        onClick={() => navigate('/dashboard')}
                        className="btn btn-primary" 
                        style={{flex: 2, padding: '1.4rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '16px', fontWeight: 900, cursor: 'pointer', boxShadow: '0 0 20px rgba(16, 185, 129, 0.2)'}}
                    >
                        CONFIRM AUDIT & INITIALIZE DASHBOARD →
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SessionLogAudit;
