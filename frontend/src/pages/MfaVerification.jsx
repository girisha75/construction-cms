import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ownerAuthService } from '../services/api';
import { getDeviceId } from '../utils/device';

const MfaVerification = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const challengeId = location.state?.challengeId;
    const mfaMethod = location.state?.mfaMethod || 'OTP';

    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [status, setStatus] = useState('INIT'); // INIT, OTP_SENT, VERIFYING, SUCCESS
    const [error, setError] = useState('');
    const [devOtp, setDevOtp] = useState('');
    const [trustDevice, setTrustDevice] = useState(true);

    const enteredCode = useMemo(() => otp.join(''), [otp]);

    const sendOtp = async () => {
        if (!challengeId) {
            setError('Missing challenge. Please login again.');
            return;
        }
        setError('');
        setStatus('INIT');
        try {
            const res = await ownerAuthService.mfaInitiate({ challenge_id: challengeId });
            setDevOtp(res.data?.dev_otp || '');
            setStatus('OTP_SENT');
        } catch (err) {
            setError(err?.response?.data?.detail || 'Failed to initiate MFA.');
        }
    };

    useEffect(() => {
        sendOtp();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleOtpChange = (index, value) => {
        if (!/^\d*$/.test(value)) return;
        const next = [...otp];
        next[index] = value;
        setOtp(next);
        if (value && index < 5) {
            document.getElementById(`otp-${index + 1}`)?.focus();
        }
    };

    const handleVerify = async () => {
        if (enteredCode.length !== 6) return;
        setStatus('VERIFYING');
        setError('');
        try {
            const deviceId = getDeviceId();
            const res = await ownerAuthService.mfaVerify({
                challenge_id: challengeId,
                otp: enteredCode,
                device_id: deviceId,
                trust_device: trustDevice
            });
            localStorage.setItem('token', res.data.access_token);
            setStatus('SUCCESS');
            setTimeout(() => navigate('/security'), 800);
        } catch (err) {
            setStatus('OTP_SENT');
            setError(err?.response?.data?.detail || 'Invalid OTP. Try again.');
            setOtp(['', '', '', '', '', '']);
            document.getElementById('otp-0')?.focus();
        }
    };

    return (
        <div style={{ minHeight: '100vh', background: '#020617', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '6rem', color: 'white' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem' }}>
                <div style={{ width: '32px', height: '32px', background: '#e11d48', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 900 }}>
                    B
                </div>
                <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '0.1em' }}>SENTINEL CORE SECURITY</span>
            </div>

            <div style={{ width: '100%', maxWidth: '520px', textAlign: 'center' }}>
                <h2 style={{ fontSize: '1.75rem', fontWeight: 900, marginBottom: '0.5rem' }}>Owner MFA Verification</h2>
                <p style={{ color: '#64748b', marginBottom: '2.5rem' }}>Method: {mfaMethod}</p>

                {error && (
                    <div style={{ background: 'rgba(225,29,72,0.12)', border: '1px solid #e11d48', padding: '0.9rem 1rem', borderRadius: '12px', color: '#fecdd3', fontWeight: 700, marginBottom: '1.5rem' }}>
                        {error}
                    </div>
                )}

                {status !== 'SUCCESS' ? (
                    <div style={{ background: '#0b1220', border: '1px solid #1e293b', borderRadius: '24px', padding: '2rem' }}>
                        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', marginBottom: '1.25rem' }}>
                            {otp.map((d, i) => (
                                <input
                                    key={i}
                                    id={`otp-${i}`}
                                    type="tel"
                                    inputMode="numeric"
                                    maxLength="1"
                                    value={d}
                                    onChange={(e) => handleOtpChange(i, e.target.value)}
                                    style={{ width: '45px', height: '55px', background: 'transparent', border: '2px solid #1e293b', borderRadius: '10px', color: 'white', textAlign: 'center', fontSize: '1.5rem', outline: 'none' }}
                                />
                            ))}
                        </div>

                        {devOtp && (
                            <div style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid #10b981', padding: '0.75rem', borderRadius: '12px', color: '#34d399', fontSize: '0.85rem', marginBottom: '1.25rem', fontWeight: 800 }}>
                                DEV OTP: {devOtp}
                            </div>
                        )}

                        <label style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem', color: '#cbd5e1', fontWeight: 700 }}>
                            <input type="checkbox" checked={trustDevice} onChange={(e) => setTrustDevice(e.target.checked)} />
                            Trust this device
                        </label>

                        <button
                            onClick={handleVerify}
                            disabled={status === 'VERIFYING' || enteredCode.length !== 6}
                            style={{ background: '#10b981', color: 'white', fontWeight: 900, width: '100%', padding: '1.1rem', borderRadius: '14px', border: 'none', opacity: (enteredCode.length !== 6 || status === 'VERIFYING') ? 0.7 : 1, cursor: (enteredCode.length !== 6 || status === 'VERIFYING') ? 'not-allowed' : 'pointer' }}
                        >
                            {status === 'VERIFYING' ? 'VERIFYING…' : 'VERIFY OTP'}
                        </button>

                        <button
                            onClick={sendOtp}
                            style={{ marginTop: '1rem', width: '100%', padding: '1rem', borderRadius: '14px', border: '1px solid #1e293b', background: 'transparent', color: '#94a3b8', fontWeight: 800, cursor: 'pointer' }}
                        >
                            Resend OTP
                        </button>
                    </div>
                ) : (
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '5rem', color: '#10b981', marginBottom: '1.5rem' }}>🛡️</div>
                        <h2 style={{ color: '#10b981', fontWeight: 900, letterSpacing: '0.08em' }}>MFA VERIFIED</h2>
                        <p style={{ color: '#94a3b8', marginTop: '0.75rem' }}>Redirecting to device security…</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MfaVerification;
