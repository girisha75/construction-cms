import React from 'react';
import Sidebar from '../components/Sidebar';

const SessionLog = () => {
    // Session Management Data (Mock following schema)
    const sessions = [
        {
            Session_ID: "TK-902-BX-11",
            Owner_ID: "u-990-uuid-77",
            Session_Start_Time: "2026-03-31 08:00:12",
            Last_Activity: "2 mins ago",
            Session_Status: "Active",
            Expiry_Time: "2026-03-31 16:00:00"
        },
        {
            Session_ID: "TK-445-CY-09",
            Owner_ID: "u-990-uuid-77",
            Session_Start_Time: "2026-03-30 09:12:45",
            Last_Activity: "Yesterday",
            Session_Status: "Revoked",
            Expiry_Time: "Expired"
        }
    ];

    // Emergency Access Log Data
    const emergencyLogs = [
        {
            Emergency_Log_ID: 455903212,
            Owner_ID: "u-990-uuid-77",
            Emergency_PIN_Used: true,
            Used_Time: "2026-03-31 11:22:04",
            Risk_Level: "High",
            Action_Taken: "Structural Override: Initialized manual site gate release due to regional network outage."
        }
    ];

    return (
        <div style={{display: 'flex', minHeight: '100vh', background: '#f8fafc'}}>
            <Sidebar />
            
            <main style={{flex: 1, padding: '4rem'}}>
                <header style={{marginBottom: '4rem'}}>
                    <div style={{color: '#ed1c24', fontWeight: 800, marginBottom: '1rem', fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase'}}>SENTINEL AUDIT TRAIL</div>
                    <h1 style={{fontSize: '2.5rem', fontWeight: 800}}>Session Identity & Security Logs</h1>
                    <p style={{color: '#64748b', fontSize: '1.1rem'}}>Tracing real-time project owner activities and emergency overrides.</p>
                </header>

                {/* Section 1: Session Management */}
                <section style={{marginBottom: '6rem'}}>
                    <h3 style={{fontSize: '1.5rem', fontWeight: 800, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem'}}>
                         <span>SESSION MANAGEMENT</span>
                         <div style={{height: '1px', flex: 1, background: '#e2e8f0'}}></div>
                    </h3>
                    <div style={{background: 'white', border: '1px solid #e2e8f0', borderRadius: '20px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)'}}>
                        <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
                            <thead style={{background: '#f1f5f9'}}>
                                <tr>
                                    <th style={{padding: '1.5rem', fontSize: '0.8rem', color: '#475569'}}>SESSION_ID / OWNER_ID</th>
                                    <th style={{padding: '1.5rem', fontSize: '0.8rem', color: '#475569'}}>START_TIME</th>
                                    <th style={{padding: '1.5rem', fontSize: '0.8rem', color: '#475569'}}>LAST_ACTIVITY</th>
                                    <th style={{padding: '1.5rem', fontSize: '0.8rem', color: '#475569'}}>SESSION_STATUS</th>
                                    <th style={{padding: '1.5rem', fontSize: '0.8rem', color: '#475569'}}>EXPIRY_TIME</th>
                                    <th style={{padding: '1.5rem', fontSize: '0.8rem', color: '#475569'}}>ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sessions.map((s, i) => (
                                    <tr key={i} style={{borderBottom: '1px solid #f1f5f9'}}>
                                        <td style={{padding: '2rem 1.5rem'}}>
                                            <div style={{fontWeight: 700, color: '#1e293b'}}>{s.Session_ID}</div>
                                            <div style={{fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.25rem'}}>{s.Owner_ID}</div>
                                        </td>
                                        <td style={{padding: '2rem 1.5rem', fontSize: '0.9rem'}}>{s.Session_Start_Time}</td>
                                        <td style={{padding: '2rem 1.5rem', fontSize: '0.9rem'}}>{s.Last_Activity}</td>
                                        <td style={{padding: '2rem 1.5rem'}}>
                                            <span style={{
                                                padding: '0.4rem 1rem', 
                                                borderRadius: '100px', 
                                                fontSize: '0.75rem', 
                                                fontWeight: 800,
                                                background: s.Session_Status === 'Active' ? '#dcfce7' : '#f1f5f9',
                                                color: s.Session_Status === 'Active' ? '#166534' : '#64748b'
                                            }}>{s.Session_Status.toUpperCase()}</span>
                                        </td>
                                        <td style={{padding: '2rem 1.5rem', fontSize: '0.85rem', fontWeight: 600, color: s.Expiry_Time === 'Expired' ? '#e11d48' : '#1e293b'}}>{s.Expiry_Time}</td>
                                        <td style={{padding: '2rem 1.5rem'}}>
                                            <button style={{border: '1px solid #e2e8f0', background: 'white', padding: '0.5rem 1rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer'}}>TERMINATE</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Section 2: Emergency Access Log */}
                <section>
                    <h3 style={{fontSize: '1.5rem', fontWeight: 800, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem', color: '#e11d48'}}>
                         <span>EMERGENCY ACCESS LOG</span>
                         <div style={{height: '1px', flex: 1, background: '#fee2e2'}}></div>
                    </h3>
                    <div style={{background: 'white', border: '1px solid #fee2e2', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(225, 29, 72, 0.05)'}}>
                        <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left', background: 'rgba(254, 242, 242, 0.2)'}}>
                            <thead style={{background: '#fef2f2'}}>
                                <tr>
                                    <th style={{padding: '1.5rem', fontSize: '0.8rem', color: '#991b1b'}}>LOG_ID / OWNER_ID</th>
                                    <th style={{padding: '1.5rem', fontSize: '0.8rem', color: '#991b1b'}}>PIN_USED</th>
                                    <th style={{padding: '1.5rem', fontSize: '0.8rem', color: '#991b1b'}}>TIMESTAMP</th>
                                    <th style={{padding: '1.5rem', fontSize: '0.8rem', color: '#991b1b'}}>RISK_LEVEL</th>
                                    <th style={{padding: '1.5rem', fontSize: '0.8rem', color: '#991b1b'}}>ACTION_TAKEN</th>
                                </tr>
                            </thead>
                            <tbody>
                                {emergencyLogs.map((log, i) => (
                                    <tr key={i}>
                                        <td style={{padding: '2rem 1.5rem'}}>
                                            <div style={{fontWeight: 700}}>{log.Emergency_Log_ID}</div>
                                            <div style={{fontSize: '0.7rem', color: '#94a3b8'}}>{log.Owner_ID}</div>
                                        </td>
                                        <td style={{padding: '2rem 1.5rem'}}>
                                            <span style={{color: '#ef4444', fontWeight: 900, fontSize: '0.8rem'}}>✓ {log.Emergency_PIN_Used ? 'POSITIVE' : 'NEGATIVE'}</span>
                                        </td>
                                        <td style={{padding: '2rem 1.5rem', fontSize: '0.9rem'}}>{log.Used_Time}</td>
                                        <td style={{padding: '2rem 1.5rem'}}>
                                            <span style={{background: '#7f1d1d', color: 'white', padding: '0.4rem 1rem', borderRadius: '100px', fontSize: '0.7rem', fontWeight: 900}}>{log.Risk_Level.toUpperCase()}</span>
                                        </td>
                                        <td style={{padding: '2rem 1.5rem', fontSize: '0.85rem', color: '#475569', lineHeight: 1.5, maxWidth: '400px'}}>{log.Action_Taken}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default SessionLog;
