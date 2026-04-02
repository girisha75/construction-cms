import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { ownerService } from '../services/api';
import { 
    Lock, Unlock, ShieldAlert, TrendingDown, 
    DollarSign, Activity, FileCheck, AlertTriangle, 
    XCircle, CheckCircle2, Fingerprint, Clock,
    BarChart3, Layers, FileText, ChevronRight
} from 'lucide-react';
import { 
    AreaChart, Area, XAxis, YAxis, CartesianGrid, 
    Tooltip, ResponsiveContainer, BarChart, Bar 
} from 'recharts';

const PaymentLock = () => {
    const [isLocked, setIsLocked] = useState(true);
    const [showConfirm, setShowConfirm] = useState(false);
    const [signature, setSignature] = useState('');
    const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
    const [error, setError] = useState('');

    const lockHistoryData = [
        { time: '08:00', amount: 1.2 },
        { time: '10:00', amount: 0.8 },
        { time: '12:00', amount: 2.15 },
        { time: '14:00', amount: 2.15 },
        { time: '16:00', amount: 2.15 },
        { time: '18:00', amount: 1.5 },
    ];

    const lockedProjects = [
        { code: 'BN-2026-002', name: 'Grand Mall Mumbai', type: 'Commercial', amount: '₹ 1.25 Cr', reason: 'High Risk Alert: Foundation Variance', severity: 'Critical' },
        { code: 'BN-2026-003', name: 'Austin Industrial Park', type: 'Industrial', amount: '$ 450,000', reason: 'Owner Global Freeze Active', severity: 'High' },
        { code: 'BN-2026-009', name: 'Skyline Residence', type: 'Residential', amount: '₹ 85.4 Lakh', reason: 'Unverified Material Invoice', severity: 'Normal' }
    ];

    useEffect(() => {
        const fetchStatus = async () => {
            try {
                const res = await ownerService.getPaymentLockStatus();
                setIsLocked(Boolean(res.data?.is_locked));
            } catch (e) {
                setError(e?.response?.data?.detail || 'Failed to fetch payment lock status.');
            }
        };
        fetchStatus();
        const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString()), 1000);
        return () => clearInterval(timer);
    }, []);

    const handleRelease = async () => {
        if (!signature || signature.length < 3) {
            alert("Digital Signature Required for Release.");
            return;
        }
        try {
            await ownerService.releasePaymentLock(signature);
            setIsLocked(false);
            setShowConfirm(false);
            setSignature('');
            setError('');
        } catch (e) {
            alert(e?.response?.data?.detail || 'Release failed.');
        }
    }

    const StatCard = ({ label, value, icon: Icon, color, subValue }) => (
        <div style={{padding: '2.5rem', background: 'white', borderRadius: '32px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', overflow: 'hidden'}} className="hover-lift">
            <div style={{width: '52px', height: '52px', background: `${color}10`, borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: color}}>
                <Icon size={24} />
            </div>
            <div>
                <div style={{fontSize: '0.75rem', fontWeight: 900, color: '#94a3b8', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.25rem'}}>{label}</div>
                <div style={{fontSize: '1.75rem', fontWeight: 900, color: '#0f172a'}}>{value}</div>
                {subValue && <div style={{fontSize: '0.75rem', color: color, fontWeight: 700, marginTop: '0.25rem'}}>{subValue}</div>}
            </div>
        </div>
    );

    return (
        <div style={{display: 'flex', minHeight: '100vh', background: '#f8fafc'}}>
            <Sidebar />
            <main style={{flex: 1, padding: '3.5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem'}}>
                
                {/* 1️ EXECUTIVE HEADER */}
                <header style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
                    <div>
                        <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem'}}>
                            <div style={{padding: '0.5rem 1rem', background: isLocked ? '#fef2f2' : '#f0fdf4', color: isLocked ? '#ed1c24' : '#10b981', borderRadius: '99px', fontSize: '0.7rem', fontWeight: 900, border: `1px solid ${isLocked ? '#fee2e2' : '#dcfce7'}`, display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                                <div style={{width: '6px', height: '6px', background: isLocked ? '#ed1c24' : '#10b981', borderRadius: '50%', animation: isLocked ? 'pulse-red 1.5s infinite' : 'none'}}></div>
                                SYSTEM_STATUS: {isLocked ? 'CAPITAL_LOCKED' : 'TRANSACTIONS_OPEN'}
                            </div>
                            <span style={{color: '#94a3b8', fontSize: '0.85rem', fontWeight: 700}}>BuildNova Master Sync: {currentTime}</span>
                        </div>
                        <h1 style={{fontSize: '2.5rem', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em'}}>Capital Disbursement & Lock Hub</h1>
                        <p style={{color: '#64748b', fontSize: '1rem', marginTop: '0.5rem'}}>Governing the architectural financial flow and treasury locks across the global node network.</p>
                    </div>
                    <div style={{display: 'flex', gap: '1rem'}}>
                        <button style={{padding: '1rem 2rem', background: 'white', border: '1px solid #e1e8f0', borderRadius: '16px', fontWeight: 800, fontSize: '0.85rem', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '0.75rem'}} className="hover-lift">
                            <FileText size={18} /> Financial Audit Log
                        </button>
                        {isLocked ? (
                            <button onClick={() => setShowConfirm(true)} style={{padding: '1rem 2.5rem', background: '#ed1c24', color: 'white', border: 'none', borderRadius: '16px', fontWeight: 900, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.75rem', boxShadow: '0 10px 15px -3px rgba(237, 28, 36, 0.3)'}} className="hover-lift">
                                <Unlock size={20} /> Authorize Global Release
                            </button>
                        ) : (
                            <button onClick={() => setIsLocked(true)} style={{padding: '1rem 2.5rem', background: '#0f172a', color: 'white', border: 'none', borderRadius: '16px', fontWeight: 900, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.75rem', boxShadow: '0 10px 15px -3px rgba(15, 23, 42, 0.3)'}} className="hover-lift">
                                <Lock size={20} /> Initiate Capital Freeze
                            </button>
                        )}
                    </div>
                </header>

                {error && (
                    <div style={{background: '#fef2f2', border: '1px solid #fee2e2', color: '#b91c1c', padding: '1rem 1.25rem', borderRadius: '16px', fontWeight: 800}}>
                        {error}
                    </div>
                )}

                {/* 2️ KPI INTELLIGENCE LAYER */}
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2.5rem'}}>
                    <StatCard label="Locked Transactions" value={lockedProjects.length} icon={ShieldAlert} color="#ed1c24" subValue="+1 Pending Verification" />
                    <StatCard label="Gross Frozen Volume" value="$ 2.15M" icon={TrendingDown} color="#64748b" subValue="Across 3 Nodes" />
                    <StatCard label="Capital Health" value="84.2%" icon={Activity} color="#10b981" subValue="Optimal Resilience" />
                    <StatCard label="Owner Authority" value="Level 4" icon={Fingerprint} color="#2563eb" subValue="Master Key Active" />
                </div>

                {/* 3️ TACTICAL INTELLIGENCE LAYER (Trends + Grid) */}
                <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2.5rem'}}>
                    
                    {/* LEFT: RESTRICTED QUEUE */}
                    <div style={{padding: '2.5rem', background: 'white', borderRadius: '32px', border: '1px solid #e1e8f0', display: 'flex', flexDirection: 'column', gap: '2rem'}}>
                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                            <h3 style={{fontSize: '1.25rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                                <Lock size={20} style={{color: '#ed1c24'}} />
                                Disbursement Restriction Queue
                            </h3>
                            <button style={{fontSize: '0.8rem', fontWeight: 900, color: '#ed1c24', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem'}}>
                                Full Transaction Scan <ChevronRight size={16} />
                            </button>
                        </div>

                        <div style={{display: 'flex', flexDirection: 'column', gap: '1.25rem'}}>
                            {lockedProjects.map((p, i) => (
                                <div key={i} style={{padding: '1.75rem', background: '#f8fafc', borderRadius: '24px', border: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}} className="hover-lift">
                                    <div style={{display: 'flex', gap: '1.5rem', alignItems: 'center'}}>
                                        <div style={{width: '48px', height: '48px', background: 'white', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', border: '1px solid #e2e8f0'}}>
                                            <Layers size={20} />
                                        </div>
                                        <div>
                                            <div style={{fontSize: '1rem', fontWeight: 800, color: '#1e293b'}}>{p.name} <span style={{fontSize: '0.75rem', color: '#94a3b8', fontWeight: 500}}>Node #{p.code}</span></div>
                                            <div style={{fontSize: '0.8rem', color: '#ed1c24', fontWeight: 700, marginTop: '0.25rem'}}>{p.reason}</div>
                                        </div>
                                    </div>
                                    <div style={{textAlign: 'right'}}>
                                        <div style={{fontSize: '1.1rem', fontWeight: 900, color: '#0f172a'}}>{p.amount}</div>
                                        <div style={{fontSize: '0.7rem', fontWeight: 900, color: p.severity === 'Critical' ? '#ed1c24' : '#f59e0b', background: p.severity === 'Critical' ? '#fef2f2' : '#fffbeb', padding: '0.25rem 0.5rem', borderRadius: '4px', marginTop: '0.5rem', display: 'inline-block'}}>
                                            {p.severity.toUpperCase()} LOCK
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT: LOCK TRENDS */}
                    <div style={{display: 'flex', flexDirection: 'column', gap: '2.5rem'}}>
                        <div style={{padding: '2.5rem', background: 'white', borderRadius: '32px', border: '1px solid #e1e8f0'}}>
                            <div style={{fontSize: '0.85rem', fontWeight: 900, color: '#1e293b', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                                <BarChart3 size={18} color="#2563eb" />
                                24H LOCK INTENSITY
                            </div>
                            <div style={{height: '200px', width: '100%'}}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={lockHistoryData}>
                                        <defs>
                                            <linearGradient id="colorLock" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#ed1c24" stopOpacity={0.1}/>
                                                <stop offset="95%" stopColor="#ed1c24" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <Area type="monotone" dataKey="amount" stroke="#ed1c24" strokeWidth={3} fillOpacity={1} fill="url(#colorLock)" />
                                        <Tooltip />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div style={{padding: '2.5rem', background: '#020617', borderRadius: '32px', color: 'white', position: 'relative'}}>
                             <div style={{fontSize: '0.75rem', fontWeight: 900, color: '#ed1c24', marginBottom: '1rem', letterSpacing: '0.1em'}}>TACTICAL OVERRIDE</div>
                             <h4 style={{fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem'}}>Global Sentinel Active</h4>
                             <p style={{fontSize: '0.85rem', color: '#94a3b8', lineHeight: '1.6', marginBottom: '1.5rem'}}>All high-value capital outflows now require Level 4 Biometric Handshake & Digital Signature.</p>
                             <button style={{width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontWeight: 800, fontSize: '0.8rem', cursor: 'pointer'}} className="hover-lift">
                                 Configure Sensitivity
                             </button>
                        </div>
                    </div>

                </div>

                {/* 4️ AUTHORIZATION MODAL (Owner Master Level) */}
                {showConfirm && (
                    <div style={{position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(2, 6, 23, 0.8)', backdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000}}>
                        <div style={{width: '650px', background: 'white', borderRadius: '40px', padding: '4rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'}}>
                            <div style={{textAlign: 'center', marginBottom: '3rem'}}>
                                <div style={{width: '80px', height: '80px', background: '#f0fdf4', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981', margin: '0 auto 2rem'}}>
                                    <FileCheck size={40} />
                                </div>
                                <h1 style={{fontSize: '2rem', fontWeight: 900, color: '#0f172a'}}>Authorization Requested</h1>
                                <p style={{color: '#64748b', marginTop: '0.5rem'}}>Confirm the global release of treasury capital nodes.</p>
                            </div>

                            <div style={{background: '#f8fafc', border: '1px solid #e1e8f0', borderRadius: '24px', padding: '2rem', display: 'flex', justifyContent: 'space-around', marginBottom: '3rem'}}>
                                <div style={{textAlign: 'center'}}>
                                    <div style={{fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', marginBottom: '0.25rem'}}>NODES TO UNLOCK</div>
                                    <div style={{fontSize: '1.5rem', fontWeight: 900, color: '#0f172a'}}>3 Site Nodes</div>
                                </div>
                                <div style={{width: '1px', background: '#e2e8f0'}}></div>
                                <div style={{textAlign: 'center'}}>
                                    <div style={{fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', marginBottom: '0.25rem'}}>TOTAL DISBURSEMENT</div>
                                    <div style={{fontSize: '1.5rem', fontWeight: 900, color: '#10b981'}}>$ 2.15M</div>
                                </div>
                            </div>

                            <div style={{marginBottom: '3rem'}}>
                                <label style={{display: 'block', fontSize: '0.75rem', fontWeight: 900, color: '#1e293b', marginBottom: '1rem', letterSpacing: '0.1em'}}>DIGITAL HANDSHAKE SIGNATURE</label>
                                <input 
                                    type="text" 
                                    placeholder="Enter full legal name for audit log..." 
                                    value={signature}
                                    onChange={(e) => setSignature(e.target.value)}
                                    style={{width: '100%', padding: '1.5rem', fontSize: '1.25rem', fontWeight: 700, borderRadius: '20px', border: '3px solid #f1f5f9', outline: 'none', background: '#f8fafc', color: '#10b981', textAlign: 'center'}}
                                />
                                <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', color: '#94a3b8', fontSize: '0.8rem', justifyContent: 'center'}}>
                                    <Clock size={14} /> This action will be immutably recorded in the structural audit trail.
                                </div>
                            </div>

                            <div style={{display: 'flex', gap: '1.5rem'}}>
                                <button onClick={() => setShowConfirm(false)} style={{flex: 1, padding: '1.5rem', borderRadius: '20px', border: 'none', background: '#f1f5f9', color: '#64748b', fontWeight: 800, cursor: 'pointer'}}>Abort Release</button>
                                <button onClick={handleRelease} style={{flex: 2, padding: '1.5rem', borderRadius: '20px', border: 'none', background: '#10b981', color: 'white', fontWeight: 900, fontSize: '1rem', cursor: 'pointer', boxShadow: '0 15px 25px -5px rgba(16, 185, 129, 0.3)'}}>RELEASE CAPITAL NODES</button>
                            </div>
                        </div>
                    </div>
                )}

            </main>
            <style>{`
                @keyframes pulse-red {
                    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(237, 28, 36, 0.7); }
                    70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(237, 28, 36, 0); }
                    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(237, 28, 36, 0); }
                }
                .hover-lift:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 15px 30px -5px rgba(0,0,0,0.05);
                    transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    z-index: 10;
                }
            `}</style>
        </div>
    );
};

export default PaymentLock;
