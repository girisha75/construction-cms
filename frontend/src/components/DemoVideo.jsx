import React from 'react';

const DemoVideo = () => {
    return (
        <section className="demo-video-section" style={{padding: '8rem 0', background: 'var(--bg-subtle)'}}>
            <div className="container" style={{textAlign: 'center'}}>
                <div className="section-title">
                    <h2 style={{fontSize: '3rem', marginBottom: '1.5rem'}}>Platform Walkthrough. 🎥</h2>
                    <p>Experience the full interface and AI-driven features in regular speed.</p>
                </div>
                
                <div style={{
                    maxWidth: '1000px', 
                    margin: '0 auto', 
                    background: 'white', 
                    padding: '1rem', 
                    borderRadius: '24px', 
                    boxShadow: 'var(--shadow-lg)',
                    border: '8px solid white',
                    overflow: 'hidden'
                }}>
                    <img 
                        src="/cms_demo.webp" 
                        alt="BuildNova CMS Platform Demo Video" 
                        style={{
                            width: '100%', 
                            borderRadius: '16px',
                            display: 'block',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                        }}
                    />
                </div>
                
                <div style={{marginTop: '3.5rem', display: 'flex', gap: '2rem', justifyContent: 'center'}}>
                    <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                        <span style={{width: '10px', height: '10px', background: 'var(--primary)', borderRadius: '50%'}}></span>
                        <span style={{fontSize: '0.9rem', fontWeight: 600}}>System Tour</span>
                    </div>
                    <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                        <span style={{width: '10px', height: '10px', background: 'var(--primary)', borderRadius: '50%'}}></span>
                        <span style={{fontSize: '0.9rem', fontWeight: 600}}>AI Logic Showcase</span>
                    </div>
                    <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                        <span style={{width: '10px', height: '10px', background: 'var(--primary)', borderRadius: '50%'}}></span>
                        <span style={{fontSize: '0.9rem', fontWeight: 600}}>Fast Navigation</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DemoVideo;
