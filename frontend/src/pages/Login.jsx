import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ownerAuthService } from '../services/api';
import { getDeviceId } from '../utils/device';

const Login = () => {
    const navigate = useNavigate();
    const [loginUsername, setLoginUsername] = useState('');
    const [password, setPassword] = useState('');
    const [rememberDevice, setRememberDevice] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const deviceId = getDeviceId();
            const res = await ownerAuthService.login({
                login_username: loginUsername.trim(),
                password,
                device_id: deviceId,
                remember_device: rememberDevice
            });
            if (res.data?.mfa_required && res.data?.challenge_id) {
                navigate('/mfa', { state: { challengeId: res.data.challenge_id, mfaMethod: res.data.mfa_method } });
                return;
            }
            setError('MFA is required for Owner login.');
        } catch (err) {
            setError(err?.response?.data?.detail || 'Login failed. Check credentials and try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh', 
            background: '#f8fafc', 
            display: 'flex', 
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: '6rem'
        }}>
            {/* Logo Center */}
            <Link to="/" style={{display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', marginBottom: '3rem'}}>
                <div style={{width: '40px', height: '40px', background: '#ed1c24', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 900, fontSize: '1.25rem'}}>B</div>
                <span style={{fontSize: '2rem', fontWeight: 800, color: '#1e293b', letterSpacing: '-0.04em'}}>BuildNova</span>
            </Link>

            <div style={{
                width: '100%', 
                maxWidth: '450px', 
                background: 'white', 
                padding: '3.5rem', 
                borderRadius: '8px', 
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
                border: '1px solid #e2e8f0'
            }}>
                <h2 style={{fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.75rem', textAlign: 'center'}}>Sign in</h2>
                <p style={{color: '#64748b', textAlign: 'center', marginBottom: '2.5rem', fontSize: '0.95rem'}}>to access BuildNova Projects</p>

                {error && (
                    <div style={{background: '#fef2f2', border: '1px solid #fee2e2', color: '#b91c1c', padding: '0.85rem 1rem', borderRadius: '6px', fontWeight: 700, fontSize: '0.9rem', marginBottom: '1.5rem'}}>
                        {error}
                    </div>
                )}
                
                <form onSubmit={handleLogin} style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                    <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
                        <label style={{fontSize: '0.85rem', fontWeight: 700, color: '#475569'}}>Email or Username</label>
                        <input 
                            type="text" 
                            placeholder="e.g. john@buildnova.tech"
                            value={loginUsername}
                            onChange={(e) => setLoginUsername(e.target.value)}
                            style={{padding: '0.85rem 1rem', borderRadius: '4px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '1rem', transition: 'var(--transition)'}}
                            onFocus={(e) => e.target.style.borderColor = '#ed1c24'}
                            onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
                        />
                    </div>
                    <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                            <label style={{fontSize: '0.85rem', fontWeight: 700, color: '#475569'}}>Password</label>
                            <a href="/forgot" style={{fontSize: '0.8rem', color: '#2563eb', textDecoration: 'none', fontWeight: 600}}>Forgot password?</a>
                        </div>
                        <input 
                            type="password" 
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{padding: '0.85rem 1rem', borderRadius: '4px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '1rem', transition: 'var(--transition)'}}
                            onFocus={(e) => e.target.style.borderColor = '#ed1c24'}
                            onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
                        />
                    </div>

                    <label style={{display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', fontWeight: 700, color: '#475569'}}>
                        <input type="checkbox" checked={rememberDevice} onChange={(e) => setRememberDevice(e.target.checked)} />
                        Remember this device (Owner trusted device)
                    </label>
                    
                    <button type="submit" disabled={loading} className="btn btn-primary" style={{marginTop: '1rem', padding: '1rem', textAlign: 'center', borderRadius: '4px', textTransform: 'uppercase', fontWeight: 800, opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer'}}>
                        {loading ? 'Signing In…' : 'Sign In'}
                    </button>
                </form>

                <div style={{margin: '2.5rem 0', display: 'flex', alignItems: 'center', gap: '1rem', opacity: 0.5}}>
                    <div style={{flex: 1, height: '1px', background: '#e2e8f0'}}></div>
                    <span style={{fontSize: '0.75rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase'}}>or sign in with</span>
                    <div style={{flex: 1, height: '1px', background: '#e2e8f0'}}></div>
                </div>

                <div style={{display: 'flex', gap: '1rem', opacity: 0.7}}>
                    <button style={{flex: 1, padding: '0.75rem', background: 'white', border: '1px solid #e2e8f0', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontWeight: 600, color: '#475569', cursor: 'pointer'}}>
                        <span>G</span> Google
                    </button>
                    <button style={{flex: 1, padding: '0.75rem', background: 'white', border: '1px solid #e2e8f0', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontWeight: 600, color: '#475569', cursor: 'pointer'}}>
                        <span>in</span> LinkedIn
                    </button>
                </div>

                <p style={{marginTop: '3.5rem', textAlign: 'center', fontSize: '0.9rem', color: '#64748b'}}>
                    Owner-only access. Contact your administrator if you need access.
                </p>
            </div>
            
            <footer style={{marginTop: 'auto', padding: '2rem', fontSize: '0.75rem', color: '#94a3b8', textAlign: 'center'}}>
                © 2026 BuildNova Technologies Inc. All rights reserved.
            </footer>
        </div>
    );
};

export default Login;
