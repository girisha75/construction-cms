import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { ownerService } from '../services/api';

const EmergencyOverride = () => {
    const [isActive, setIsActive] = useState(false);
    const [timeLeft, setTimeLeft] = useState(3600); // 1 hour
    const [pin, setPin] = useState('');
    const [showConfirm, setShowConfirm] = useState(false);
    const [activeOverride, setActiveOverride] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        let timer;
        if (isActive && timeLeft > 0) {
            timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        }
        return () => clearInterval(timer);
    }, [isActive, timeLeft]);

    useEffect(() => {
        const load = async () => {
            try {
                const res = await ownerService.listActiveOverrides();
                const first = Array.isArray(res.data) && res.data.length > 0 ? res.data[0] : null;
                if (!first) return;
                setActiveOverride(first);
                setIsActive(true);
                if (first.end_time) {
                    const secs = Math.max(0, Math.floor((new Date(first.end_time).getTime() - Date.now()) / 1000));
                    setTimeLeft(secs);
                }
            } catch (e) {
                setError(e?.response?.data?.detail || 'Failed to load active overrides.');
            }
        };
        load();
    }, []);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    const initOverride = async () => {
        if (pin !== '1234') { // Mock Emergency PIN
            alert("FATAL ERROR: INVALID EMERGENCY PIN. System access locked for 30s.");
            return;
        }
        try {
            const res = await ownerService.createOverride({
                override_type: 'System',
                override_scope: 'Global',
                override_reason: 'Emergency override activated by Owner',
                override_duration_minutes: 60,
                estimated_risk_value: '$ 4.2M'
            });
            setActiveOverride(res.data);
            setIsActive(true);
            if (res.data?.end_time) {
                const secs = Math.max(0, Math.floor((new Date(res.data.end_time).getTime() - Date.now()) / 1000));
                setTimeLeft(secs);
            }
            setShowConfirm(false);
            setPin('');
            setError('');
        } catch (e) {
            alert(e?.response?.data?.detail || 'Override activation failed.');
        }
    }

    return (
        <div style={{display: 'flex', minHeight: '100vh', background: '#020617'}}>
            <Sidebar dark />
            <main style={{flex: 1, padding: '4.5rem', color: 'white'}}>
                <header style={{marginBottom: '5rem'}}>
                    <div style={{color: '#ed1c24', fontWeight: 900, fontSize: '0.85rem', letterSpacing: '0.2em', marginBottom: '1.25rem'}}>🚨 MASTER SYSTEM AUTHORITY</div>
                    <h1 style={{fontSize: '3rem', fontWeight: 900}}>Emergency Override Console</h1>
                    <p style={{color: '#64748b', fontSize: '1.2rem', marginTop: '0.5rem'}}>Bypass payment locks, system freezes, and structural blocks during critical site emergencies.</p>
                </header>

                {error && (
                    <div style={{background: 'rgba(237, 28, 36, 0.08)', border: '1px solid #ed1c24', padding: '1rem 1.25rem', borderRadius: '16px', fontWeight: 800, marginBottom: '2.5rem', color: '#fecdd3'}}>
                        {error}
                    </div>
                )}

                <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2.5rem', marginBottom: '5rem'}}>
                    <div className="glass" style={{padding: '3.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '32px', border: `2px solid ${isActive ? '#ed1c24' : '#1e293b'}`, transition: 'var(--transition)'}}>
                         <div style={{fontSize: '0.75rem', fontWeight: 900, color: '#94a3b8', marginBottom: '1.5rem', letterSpacing: '0.1em'}}>OVERRIDE_STATUS</div>
                         <div style={{fontSize: '2.25rem', fontWeight: 950, color: isActive ? '#ed1c24' : '#64748b'}}>{isActive ? '🔴 ACTIVE' : '⚪ INACTIVE'}</div>
                    </div>
                    {isActive && (
                        <div className="glass" style={{padding: '3.5rem', background: 'rgba(237, 28, 36, 0.1)', borderRadius: '32px', border: '2px solid #ed1c24'}}>
                            <div style={{fontSize: '0.75rem', fontWeight: 900, color: '#fca5a5', marginBottom: '1.5rem', letterSpacing: '0.1em'}}>TIME REMAINING</div>
                            <div style={{fontSize: '2.25rem', fontWeight: 950, color: '#ffffff'}}>{formatTime(timeLeft)}</div>
                        </div>
                    )}
                    <div className="glass" style={{padding: '3.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '32px', border: '1px solid #1e293b'}}>
                         <div style={{fontSize: '0.75rem', fontWeight: 900, color: '#94a3b8', marginBottom: '1.5rem', letterSpacing: '0.1em'}}>FINANCIAL EXPOSURE RISK</div>
                         <div style={{fontSize: '2.25rem', fontWeight: 950, color: '#ffffff'}}>$ 4.2M</div>
                    </div>
                </div>

                <div style={{display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '4rem'}}>
                    
                    {/* OVERRIDE INITIATION */}
                    <div style={{background: 'rgba(255,255,255,0.03)', padding: '5rem', borderRadius: '40px', border: '1px solid #1e293b'}}>
                         <h3 style={{fontSize: '1.75rem', fontWeight: 900, marginBottom: '3.5rem'}}>Initiate Strategic Override</h3>
                         
                         <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginBottom: '4rem'}}>
                             <div>
                                 <label style={{display: 'block', fontSize: '0.75rem', fontWeight: 900, color: '#94a3b8', marginBottom: '1.5rem'}}>OVERRIDE TYPE</label>
                                 <select style={{width: '100%', padding: '1.5rem', borderRadius: '16px', background: '#0f172a', border: '2px solid #1e293b', color: 'white', fontWeight: 800, fontSize: '1.1rem'}}>
                                     <option>Payment Execution Override</option>
                                     <option>Global Freeze Bypass</option>
                                     <option>Master Approval Override</option>
                                 </select>
                             </div>
                             <div>
                                 <label style={{display: 'block', fontSize: '0.75rem', fontWeight: 900, color: '#94a3b8', marginBottom: '1.5rem'}}>AUTO-EXPIRY DURATION</label>
                                 <select style={{width: '100%', padding: '1.5rem', borderRadius: '16px', background: '#0f172a', border: '2px solid #1e293b', color: 'white', fontWeight: 800, fontSize: '1.1rem'}}>
                                     <option>01:00:00 (1 Hour)</option>
                                     <option>04:00:00 (4 Hours)</option>
                                     <option>00:15:00 (15 Mins)</option>
                                 </select>
                             </div>
                         </div>
                         
                         <div style={{marginBottom: '4.5rem'}}>
                             <label style={{display: 'block', fontSize: '0.75rem', fontWeight: 900, color: '#94a3b8', marginBottom: '1.5rem'}}>MANDATORY OVERRIDE JUSTIFICATION</label>
                             <textarea 
                                placeholder="State reason for structural override (Required for Audit)..."
                                style={{width: '100%', padding: '2rem', borderRadius: '16px', background: '#0f172a', border: '2px solid #1e293b', color: 'white', fontWeight: 600, fontSize: '1.1rem', minHeight: '120px', resize: 'none'}}
                             ></textarea>
                         </div>

                         <button onClick={() => setShowConfirm(true)} style={{width: '100%', padding: '1.5rem', background: '#ed1c24', color: 'white', border: 'none', borderRadius: '16px', fontWeight: 950, fontSize: '1.25rem', cursor: 'pointer', boxShadow: '0 10px 30px rgba(237, 28, 36, 0.2)'}}>CONTINUE TO FINAL AUTHORIZATION →</button>
                    </div>

                    {/* LIVE AUDIT TRACE */}
                    <div style={{background: 'rgba(237, 28, 36, 0.02)', padding: '4rem', borderRadius: '40px', border: '1px dashed #ed1c24'}}>
                         <h4 style={{fontSize: '1.25rem', fontWeight: 900, marginBottom: '2.5rem', color: '#ed1c24'}}>Live Atomic Trace</h4>
                         <div style={{display: 'flex', flexDirection: 'column', gap: '2rem'}}>
                             <div style={{padding: '1.5rem', background: '#0f172a', borderRadius: '16px', border: '1px solid #1e293b'}}>
                                 <div style={{color: '#ed1c24', fontWeight: 900, fontSize: '0.7rem', marginBottom: '0.5rem'}}>EXECUTION NODE: TR-00912</div>
                                 <div style={{fontSize: '1rem', fontWeight: 800}}>$ 450,000 Disbursement</div>
                                 <div style={{fontSize: '0.75rem', color: '#64748b', marginTop: '0.35rem'}}>12:44:02 PM • SECURED BY OWNERSHIP HASH</div>
                             </div>
                         </div>
                    </div>

                </div>

                {/* HIGHEST SECURITY CONFIRMATION MODAL */}
                {showConfirm && (
                    <div style={{position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(2, 6, 23, 0.98)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(20px)'}}>
                        <div style={{background: '#020617', padding: '5rem', borderRadius: '48px', width: '700px', border: '2px solid #ed1c24', boxShadow: '0 0 100px rgba(237, 28, 36, 0.1)'}}>
                             <div style={{textAlign: 'center', marginBottom: '4rem'}}>
                                 <div style={{fontSize: '4.5rem', marginBottom: '2rem'}}>🔒</div>
                                 <h3 style={{fontSize: '2.5rem', fontWeight: 950, color: 'white'}}>Master PIN & Signature</h3>
                                 <p style={{color: '#64748b', marginTop: '0.75rem', fontSize: '1.1rem'}}>Authorizing emergency system override. This action is immutable.</p>
                             </div>

                             <div style={{marginBottom: '3rem'}}>
                                 <label style={{fontSize: '0.75rem', fontWeight: 950, color: '#ed1c24', display: 'block', marginBottom: '1.5rem', letterSpacing: '0.2em'}}>OWNER EMERGENCY PIN (MASTER)</label>
                                 <input 
                                    type="password" 
                                    maxLength={4}
                                    placeholder="● ● ● ●" 
                                    value={pin}
                                    onChange={(e) => setPin(e.target.value)}
                                    style={{width: '100%', padding: '1.75rem', borderRadius: '20px', background: '#0f172a', border: '3px solid #1e293b', fontSize: '2.5rem', color: 'white', textAlign: 'center', letterSpacing: '1em', fontWeight: 900, outline: 'none'}}
                                 />
                             </div>

                             <div style={{marginBottom: '4rem'}}>
                                 <label style={{fontSize: '0.75rem', fontWeight: 950, color: '#94a3b8', display: 'block', marginBottom: '1.5rem', letterSpacing: '0.2em'}}>DIGITAL SIGNATURE</label>
                                 <input 
                                    type="text" 
                                    placeholder="Sign with your legal name..." 
                                    style={{width: '100%', padding: '1.75rem', borderRadius: '20px', background: '#0f172a', border: '3px solid #1e293b', fontSize: '1.75rem', color: 'white', fontFamily: "'Dancing Script', cursive", fontWeight: 900, outline: 'none'}}
                                 />
                             </div>

                             <div style={{display: 'flex', gap: '2rem'}}>
                                 <button onClick={() => setShowConfirm(false)} style={{flex: 1, padding: '1.5rem', borderRadius: '20px', fontWeight: 900, background: 'none', border: '1px solid #1e293b', color: '#64748b', cursor: 'pointer'}}>Abort Command</button>
                                 <button onClick={initOverride} style={{flex: 2, padding: '1.5rem', borderRadius: '20px', background: '#ed1c24', color: 'white', border: 'none', fontWeight: 950, fontSize: '1.25rem', cursor: 'pointer'}}>ACTIVATE MASTER OVERRIDE! →</button>
                             </div>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
};

export default EmergencyOverride;
