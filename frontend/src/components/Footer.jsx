import React from 'react';

const Footer = () => {
    return (
        <footer className="footer" style={{padding: '6rem 0', background: '#020617', color: 'white'}}>
            <div className="container">
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '4rem', marginBottom: '4rem'}}>
                    <div>
                        <div className="logo" style={{fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: 800, color: 'var(--primary)', textDecoration: 'none'}}>BuildNova</div>
                        <p style={{color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.8}}>Next-generation Construction Management System for the modern enterprise.</p>
                    </div>
                    <div>
                        <h4 style={{marginBottom: '1.5rem', fontSize: '1.1rem'}}>Company</h4>
                        <ul className="footer-links" style={{listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', color: '#94a3b8', fontSize: '0.9rem'}}>
                            <li><a href="/" style={{textDecoration: 'none', color: 'inherit'}}>About Us</a></li>
                            <li><a href="/" style={{textDecoration: 'none', color: 'inherit'}}>Careers</a></li>
                            <li><a href="/" style={{textDecoration: 'none', color: 'inherit'}}>Legal & Privacy</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 style={{marginBottom: '1.5rem', fontSize: '1.1rem'}}>Contact</h4>
                        <ul className="footer-links" style={{listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', color: '#94a3b8', fontSize: '0.9rem'}}>
                            <li>Email: support@buildnova.tech</li>
                            <li>Phone: +1 (555) 012-3456</li>
                            <li>Office: Silicon Valley HQ</li>
                        </ul>
                    </div>
                </div>
                <div style={{paddingTop: '2.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', textAlign: 'center', color: '#64748b', fontSize: '0.85rem'}}>
                    © 2026 BuildNova Technologies Inc. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
