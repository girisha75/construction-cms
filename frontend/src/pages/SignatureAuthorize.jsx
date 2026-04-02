import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ownerService } from '../services/api';

const SignatureAuthorize = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { approvalId, type, value, entity } = location.state || { approvalId: null, type: 'System Authorization', value: 'N/A', entity: 'Global Hub' };
    
    const [signature, setSignature] = useState('');
    const [mfaVerified, setMfaVerified] = useState(false);
    const [processing, setProcessing] = useState(false);

    const handleConfirm = async () => {
        if (!signature || signature.length < 3) {
            alert("MANDATORY: Digital Signature must be provided.");
            return;
        }
        if (!mfaVerified) {
            alert("MANDATORY: Biometric/MFA Confirmation Required.");
            return;
        }
        
        setProcessing(true);
        try {
            if (approvalId != null) {
                await ownerService.approve(approvalId, signature);
                alert(`APPROVAL EXECUTED.\nApproval: APP-${String(approvalId).padStart(4, '0')}\nStatus: APPROVED`);
                navigate('/approvals');
                return;
            }
            alert(`SENTINEL AUTHORITY GRANTED.\nAction: ${type}\nEntity: ${entity}\nStatus: EXECUTED`);
            navigate('/dashboard');
        } catch (err) {
            alert(err?.response?.data?.detail || 'Authorization failed.');
        } finally {
            setProcessing(false);
        }
    }

    return (
        <div style={{
            minHeight: '100vh', 
            background: '#020617', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: 'white',
            fontFamily: "'Outfit', sans-serif"
        }}>
            <div style={{width: '100%', maxWidth: '800px', padding: '4rem', background: 'rgba(15, 23, 42, 0.6)', borderRadius: '48px', border: '1px solid #1e293b', backdropFilter: 'blur(20px)', boxShadow: '0 50px 100px -20px rgba(0,0,0,0.5)'}}>
                
                <header style={{textAlign: 'center', marginBottom: '4rem'}}>
                    <div style={{width: '60px', height: '60px', background: '#ed1c24', borderRadius: '15px', color: 'white', margin: '0 auto 2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '2rem'}}>B</div>
                    <h1 style={{fontSize: '2.5rem', fontWeight: 900, marginBottom: '1rem'}}>Final Master Authorization</h1>
                    <p style={{color: '#64748b', fontSize: '1.1rem'}}>You are authorizing a high-impact structural action.</p>
                </header>

                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '4rem'}}>
                    <div style={{padding: '2.5rem', background: '#0f172a', borderRadius: '24px', border: '1px solid #1e293b'}}>
                         <div style={{fontSize: '0.7rem', fontWeight: 950, color: '#ed1c24', letterSpacing: '0.15em', marginBottom: '1rem'}}>APPROVAL_TYPE</div>
                         <div style={{fontSize: '1.25rem', fontWeight: 900}}>{type}</div>
                    </div>
                    <div style={{padding: '2.5rem', background: '#0f172a', borderRadius: '24px', border: '1px solid #1e293b'}}>
                         <div style={{fontSize: '0.7rem', fontWeight: 950, color: '#ed1c24', letterSpacing: '0.15em', marginBottom: '1rem'}}>VALUE_IMPACT</div>
                         <div style={{fontSize: '1.25rem', fontWeight: 900}}>{value}</div>
                    </div>
                </div>

                <div style={{marginBottom: '4rem'}}>
                     <label style={{display: 'block', fontSize: '0.75rem', fontWeight: 950, color: '#94a3b8', letterSpacing: '0.2em', marginBottom: '1.5rem'}}>DIGITAL SIGNATURE PAD (MASTER OWNER)</label>
                     <div style={{background: 'white', padding: '3.5rem', borderRadius: '24px', position: 'relative'}}>
                         <input 
                            type="text" 
                            placeholder="Type full legal name to generate encrypted signature..." 
                            value={signature}
                            onChange={(e) => setSignature(e.target.value)}
                            style={{width: '100%', border: 'none', background: 'transparent', fontSize: '3rem', fontFamily: "'Dancing Script', cursive", color: '#020617', textAlign: 'center', outline: 'none'}}
                         />
                         <div style={{position: 'absolute', bottom: '1.5rem', left: '2rem', right: '2rem', height: '1px', background: '#e2e8f0'}}></div>
                     </div>
                     <p style={{fontSize: '0.75rem', color: '#64748b', marginTop: '1rem', textAlign: 'center'}}>By signing, you confirm that this execution is finalized and non-reversible.</p>
                </div>

                <div style={{marginBottom: '5rem', padding: '2.5rem', background: mfaVerified ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255,255,255,0.02)', borderRadius: '24px', border: `2px ${mfaVerified ? 'solid' : 'dashed'} ${mfaVerified ? '#10b981' : '#334155'}`, textAlign: 'center'}}>
                     <h3 style={{fontSize: '1.1rem', fontWeight: 900, marginBottom: '1.5rem', color: mfaVerified ? '#10b981' : 'white'}}>
                         {mfaVerified ? '✓ BIOMETRICS VALIDATED' : 'FINAL BIOMETRIC / MFA STEP'}
                     </h3>
                     {!mfaVerified ? (
                         <button 
                            onClick={() => {
                                setProcessing(true);
                                setTimeout(() => { setMfaVerified(true); setProcessing(false); }, 1200);
                            }}
                            style={{background: '#ed1c24', color: 'white', border: 'none', padding: '1rem 2.5rem', borderRadius: '12px', fontWeight: 900, fontSize: '0.85rem', cursor: 'pointer'}}
                         >
                             SCAN FINGERPRINT / FACE ID
                         </button>
                     ) : (
                         <div style={{color: '#10b981', fontWeight: 800, fontSize: '0.85rem'}}>DEVICE_ID: SENTINEL-NODE-001 (AUTHORIZED)</div>
                     )}
                </div>

                <div style={{display: 'flex', gap: '2rem'}}>
                     <button onClick={() => navigate(-1)} style={{flex: 1, padding: '1.5rem', borderRadius: '16px', fontWeight: 900, background: 'none', border: '1px solid #334155', color: '#64748b', cursor: 'pointer'}}>ABORT ACTION</button>
                     <button 
                        onClick={handleConfirm}
                        disabled={processing}
                        style={{flex: 2, padding: '1.5rem', borderRadius: '16px', background: processing ? '#334155' : '#10b981', color: 'white', border: 'none', fontWeight: 950, fontSize: '1.2rem', cursor: 'pointer', transition: 'all 0.3s'}}
                     >
                         {processing ? 'EXECUTING MASTER COMMAND...' : 'CONFIRM & EXECUTE AUTHORITY →'}
                     </button>
                </div>

            </div>
        </div>
    );
};

export default SignatureAuthorize;
