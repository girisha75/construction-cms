import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Resources = () => {
    const categories = [
        {
            title: 'Structural Standards',
            icon: '🏗️',
            docs: ['ISO 9001:2015 Compliance', 'BIM Level 4 Synchro-Guide', 'Concrete Resilience Matrices']
        },
        {
            title: 'Security Protocols',
            icon: '🛡️',
            docs: ['Sentinel Biometric Onboarding', 'MFA Hardware Integration', 'Data Residency & Privacy']
        },
        {
            title: 'Resource Planning',
            icon: '⚙️',
            docs: ['Hardware Lifecycle Manuals', 'Material Procurement SLAs', 'Logistics Deviation Tracking']
        }
    ];

    return (
        <div className="resources-page">
            <Navbar />
            
            <section style={{padding: '12rem 0 8rem', background: 'var(--primary)', color: 'white', textAlign: 'center'}}>
                <div className="container">
                    <div style={{color: 'var(--accent)', fontWeight: 800, marginBottom: '2rem', letterSpacing: '0.1em'}}>TECHNICAL REPOSITORY</div>
                    <h1 style={{fontSize: '4.5rem', fontWeight: 800, marginBottom: '3rem'}}>Structural Wisdom. <br/>Digitally Standardized.</h1>
                    <p style={{fontSize: '1.25rem', color: '#94a3b8', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6}}>
                        Access our comprehensive library of BIM protocols, security frameworks, and structural engineering standards.
                    </p>
                    
                    <div style={{marginTop: '5rem', maxWidth: '600px', margin: '5rem auto 0'}}>
                         <input 
                            type="text" 
                            placeholder="Search Technical Documentation..." 
                            style={{width: '100%', padding: '1.5rem 2.5rem', borderRadius: '100px', background: 'rgba(255,255,255,0.1)', color: 'white', fontSize: '1.1rem', outline: 'none', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)'}}
                         />
                    </div>
                </div>
            </section>

            <section style={{padding: '10rem 0', background: 'white'}}>
                <div className="container">
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4rem'}}>
                        {categories.map((cat, i) => (
                            <div key={i} style={{padding: '4rem 3.5rem', background: 'var(--bg-subtle)', borderRadius: '32px', border: '1px solid var(--border)', transition: 'var(--transition)'}}>
                                <div style={{fontSize: '3rem', marginBottom: '2rem'}}>{cat.icon}</div>
                                <h3 style={{fontSize: '1.75rem', fontWeight: 800, marginBottom: '2.5rem'}}>{cat.title}</h3>
                                <ul style={{listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                                    {cat.docs.map((doc, idx) => (
                                        <li key={idx} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 600, color: 'var(--text-gray)'}}>
                                            <span style={{fontSize: '0.95rem'}}>{doc}</span>
                                            <span style={{color: 'var(--primary)', cursor: 'pointer', fontSize: '1.25rem'}}>→</span>
                                        </li>
                                    ))}
                                </ul>
                                <button style={{width: '100%', marginTop: '3.5rem', padding: '1rem', background: 'white', border: '1px solid var(--border)', borderRadius: '8px', fontWeight: 800, color: 'var(--primary)', cursor: 'pointer'}}>VIEW CATEGORY</button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section style={{padding: '10rem 0', background: 'var(--bg-subtle)', textAlign: 'center'}}>
                 <div className="container">
                    <h2 style={{fontSize: '3rem', fontWeight: 800, marginBottom: '2.5rem'}}>Missing a document?</h2>
                    <p style={{color: 'var(--text-gray)', fontSize: '1.2rem', marginBottom: '4rem'}}>Our Sentinel Support is available 24/7 to provide specific technical documentation.</p>
                    <button className="btn btn-primary" style={{padding: '1.25rem 3rem'}}>REQUEST ACCESS</button>
                 </div>
            </section>

            <Footer />
        </div>
    );
};

export default Resources;
