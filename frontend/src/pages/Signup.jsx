import React from 'react';
import { Link } from 'react-router-dom';

const Signup = () => {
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
                <h2 style={{fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.75rem', textAlign: 'center'}}>Get Started</h2>
                <p style={{color: '#64748b', textAlign: 'center', marginBottom: '2.5rem', fontSize: '0.95rem'}}>Create your free BuildNova account</p>
                
                <form style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                    <div style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                        <input 
                            type="text" 
                            placeholder="Full Name"
                            style={{padding: '0.85rem 1rem', borderRadius: '4px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '1rem'}}
                        />
                        <input 
                            type="email" 
                            placeholder="Work Email"
                            style={{padding: '0.85rem 1rem', borderRadius: '4px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '1rem'}}
                        />
                         <input 
                            type="password" 
                            placeholder="Create Password"
                            style={{padding: '0.85rem 1rem', borderRadius: '4px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '1rem'}}
                        />
                    </div>
                    
                    <div style={{fontSize: '0.8rem', color: '#64748b', textAlign: 'center'}}>
                        By signing up, you agree to our <a href="/" style={{color: '#2563eb'}}>Terms of Service</a> & <a href="/" style={{color: '#2563eb'}}>Privacy Policy</a>.
                    </div>

                    <Link to="/dashboard" className="btn btn-primary" style={{marginTop: '0.5rem', padding: '1.1rem', textAlign: 'center', borderRadius: '4px', textTransform: 'uppercase', fontWeight: 800}}>SIGN UP FOR FREE</Link>
                </form>

                <p style={{marginTop: '3.5rem', textAlign: 'center', fontSize: '0.9rem', color: '#64748b'}}>
                    Already have an account? <Link to="/login" style={{color: '#ed1c24', textDecoration: 'none', fontWeight: 700}}>Sign In</Link>
                </p>
            </div>
            
            <footer style={{marginTop: 'auto', padding: '2rem', fontSize: '0.75rem', color: '#94a3b8', textAlign: 'center'}}>
                © 2026 BuildNova Technologies Inc. All rights reserved.
            </footer>
        </div>
    );
};

export default Signup;
