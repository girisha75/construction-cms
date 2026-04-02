import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { useNavigate } from 'react-router-dom';
import { ownerService } from '../services/api';

const ApprovalMaster = () => {
    const navigate = useNavigate();
    const [selectedApproval, setSelectedApproval] = useState(null);

    const [pendingApprovals, setPendingApprovals] = useState([]);
    const [historyApprovals, setHistoryApprovals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const load = async () => {
            setLoading(true);
            setError('');
            try {
                const [pending, history] = await Promise.all([ownerService.listPendingApprovals(), ownerService.listApprovalHistory()]);
                const pendingRows = (pending.data || []).map((a) => ({
                    approval_id: a.approval_id,
                    id: `APP-${String(a.approval_id).padStart(4, '0')}`,
                    type: a.approval_type,
                    project: a.project_name,
                    requester: a.requested_by,
                    value: formatAmount(a.requested_amount, a.currency),
                    risk: a.risk_flag || 'Normal'
                }));
                const historyRows = (history.data || []).map((h) => ({
                    approval_id: h.approval_id,
                    id: `APP-${String(h.approval_id).padStart(4, '0')}`,
                    type: h.approval_type,
                    project: h.project_name,
                    status: h.status,
                    time: new Date(h.timestamp).toLocaleString(),
                    owner: h.approved_by
                }));
                setPendingApprovals(pendingRows);
                setHistoryApprovals(historyRows);
            } catch (err) {
                setError(err?.response?.data?.detail || 'Failed to fetch approval queue. Check backend connectivity.');
                setPendingApprovals([]);
                setHistoryApprovals([]);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const handleAuthorize = (appr) => {
        navigate('/authorize', { state: { approvalId: appr.approval_id, type: appr.type, value: appr.value, entity: appr.project } });
    };

    const formatAmount = (amt, currency) => {
        if (!amt) return 'N/A';
        try {
            return new Intl.NumberFormat('en-IN', { style: 'currency', currency: currency || 'INR', maximumFractionDigits: 0 }).format(amt);
        } catch {
            return `${currency || ''} ${amt}`;
        }
    };

    return (
        <div style={{display: 'flex', minHeight: '100vh', background: '#f8fafc'}}>
            <Sidebar />
            <main style={{flex: 1, padding: '4rem'}}>
                <header style={{marginBottom: '4rem'}}>
                    <div style={{color: '#ed1c24', fontWeight: 800, fontSize: '0.8rem', letterSpacing: '0.15em', marginBottom: '1rem'}}>MASTER CONTROL MODULE</div>
                    <h1 style={{fontSize: '2.5rem', fontWeight: 800}}>Owner Approval Hub</h1>
                    <p style={{color: '#64748b', fontSize: '1.1rem', marginTop: '0.5rem'}}>Centralized oversight of all Payment, Budget, Vendor, and Material authorizations.</p>
                </header>

                {error && (
                    <div style={{background: '#fef2f2', color: '#b91c1c', padding: '1.25rem 1.5rem', borderRadius: '16px', border: '1px solid #fee2e2', fontWeight: 800, marginBottom: '2rem'}}>
                        {error}
                    </div>
                )}

                <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '4rem'}}>
                    
                    {/* 1️ PENDING APPROVAL QUEUE */}
                    <div>
                        <div style={{background: 'white', borderRadius: '32px', border: '1px solid #e1e8f0', overflow: 'hidden', boxShadow: 'var(--shadow-sm)'}}>
                             <div style={{padding: '2.5rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                 <h3 style={{fontSize: '1.25rem', fontWeight: 900}}>Critical Approval Queue</h3>
                                 <span style={{background: '#fef2f2', color: '#ed1c24', fontSize: '0.75rem', fontWeight: 900, padding: '0.5rem 1rem', borderRadius: '6px'}}>{pendingApprovals.length} PENDING NODES</span>
                             </div>
                             <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
                                 <thead style={{background: '#f8fafc'}}>
                                     <tr>
                                         <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>REQUEST_ID / TYPE</th>
                                         <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>PROJECT / REQUESTER</th>
                                         <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>VALUE_IMPACT</th>
                                         <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>RISK_BADGE</th>
                                         <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>ACTION</th>
                                     </tr>
                                 </thead>
                                 <tbody>
                                     {pendingApprovals.map((appr, i) => (
                                         <tr key={i} style={{borderBottom: '1px solid #f8fafc'}}>
                                              <td style={{padding: '2.5rem'}}>
                                                  <div style={{fontWeight: 900, fontSize: '1rem', color: '#1e293b'}}>{appr.id}</div>
                                                  <div style={{fontSize: '0.7rem', fontWeight: 900, color: '#ed1c24', marginTop: '0.2rem'}}>{appr.type.toUpperCase()}</div>
                                              </td>
                                              <td style={{padding: '2.5rem'}}>
                                                  <div style={{fontWeight: 800, fontSize: '0.95rem'}}>{appr.project}</div>
                                                  <div style={{fontSize: '0.75rem', color: '#94a3b8'}}>{appr.requester}</div>
                                              </td>
                                              <td style={{padding: '2.5rem', fontWeight: 800, fontSize: '1rem'}}>{appr.value}</td>
                                              <td style={{padding: '2.5rem'}}>
                                                  <span style={{fontSize: '0.75rem', fontWeight: 900, color: appr.risk === 'Low' ? '#10b981' : (appr.risk === 'Normal' ? '#2563eb' : '#ed1c24')}}>● {appr.risk.toUpperCase()}</span>
                                              </td>
                                              <td style={{padding: '2.5rem'}}>
                                                  <button onClick={() => handleAuthorize(appr)} style={{padding: '0.6rem 1.2rem', background: '#ed1c24', color: 'white', borderRadius: '8px', border: 'none', fontWeight: 900, fontSize: '0.75rem', cursor: 'pointer'}}>Review Detail</button>
                                              </td>
                                         </tr>
                                     ))}
                                 </tbody>
                             </table>
                        </div>
                    </div>

                    {/* 3️ APPROVAL HISTORY (READ-ONLY) */}
                    <div>
                        <div style={{background: 'white', padding: '3rem', borderRadius: '32px', border: '1px solid #e1e8f0', boxShadow: 'var(--shadow-sm)'}}>
                             <h4 style={{fontSize: '1.25rem', fontWeight: 900, marginBottom: '2.5rem'}}>Recent Authority History</h4>
                             <div style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                                 {historyApprovals.map((log, i) => (
                                     <div key={i} style={{padding: '1.5rem', background: '#f8fafc', borderRadius: '20px', border: '1px solid #f1f5f9'}}>
                                         <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem'}}>
                                             <span style={{fontSize: '0.7rem', fontWeight: 900, color: '#64748b'}}>{log.id} • {log.type}</span>
                                             <span style={{fontSize: '0.65rem', color: '#94a3b8'}}>{log.time}</span>
                                         </div>
                                         <div style={{fontWeight: 800, fontSize: '0.9rem', marginBottom: '0.25rem'}}>{log.project}</div>
                                         <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                             <span style={{fontSize: '0.75rem', fontWeight: 900, color: log.status === 'Approved' ? '#10b981' : '#ed1c24'}}>{log.status.toUpperCase()}</span>
                                             <span style={{fontSize: '0.7rem', color: '#94a3b8'}}>Auth By: {log.owner}</span>
                                         </div>
                                     </div>
                                 ))}
                             </div>
                             <button style={{width: '100%', marginTop: '3rem', padding: '1.25rem', border: '1px solid #e1e8f0', background: 'white', color: '#64748b', borderRadius: '12px', fontWeight: 800, cursor: 'pointer'}}>View Full Audit Trail</button>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default ApprovalMaster;
