import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="hero container">
            <div className="hero-text" style={{paddingTop: '4rem'}}>
                <div style={{display: 'inline-block', padding: '0.25rem 0.75rem', background: '#fee2e2', color: '#dc2626', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 800, marginBottom: '1.5rem', letterSpacing: '0.05em', textTransform: 'uppercase'}}>
                    BIM Level 4 Ready • ISO Certified
                </div>
                <h1 style={{fontSize: '4.8rem', fontWeight: 800, marginBottom: '2rem', color: '#1e293b'}}>Construction <span style={{color: '#ed1c24'}}>project <br/>management</span> software</h1>
                <p style={{fontSize: '1.25rem', color: '#64748b', marginBottom: '3rem', maxWidth: '600px', lineHeight: 1.6}}>
                    A building under construction demands extraordinary coordination of people, plans, and resources. 
                    A slight setback can cause the <span style={{color: '#2563eb'}}>project</span> to hit a wall. Use 
                    BuildNova Projects, the comprehensive <span style={{color: '#2563eb'}}>project management software</span>, 
                    to streamline construction operations and build projects that stand the test of time.
                </p>
                <div style={{display: 'flex', gap: '2rem', alignItems: 'center'}}>
                    <Link to="/signup" className="btn btn-primary" style={{padding: '1rem 2.5rem', fontSize: '0.9rem'}}>SIGN UP NOW</Link>
                    <div style={{display: 'flex', gap: '0.5rem', alignItems: 'center', color: '#64748b', fontSize: '0.9rem', fontWeight: 600}}>
                        <span>▶</span> WATCH DEMO
                    </div>
                </div>
                
                {/* Quote section from Zoho */}
                <div style={{marginTop: '5rem', borderLeft: '4px solid #ed1c24', paddingLeft: '1.5rem'}}>
                    <span style={{fontSize: '2rem', color: '#2563eb'}}>“</span>
                    <p style={{fontStyle: 'italic', color: '#64748b', fontSize: '1rem'}}>
                        "BuildNova has completely transformed our structural oversight from site to office."
                    </p>
                </div>
            </div>
            
            <div className="hero-image" style={{position: 'relative'}}>
                {/* Zoho Graphic Recreation */}
                <div style={{
                    width: '100%', 
                    height: '550px', 
                    background: 'linear-gradient(225deg, #f8fafc 0%, #f1f5f9 100%)', 
                    borderRadius: '40px', 
                    position: 'relative',
                    border: '1px solid #e2e8f0',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    {/* Abstract Blue/Red Shapes like the Zoho screenshot */}
                    <div style={{
                        position: 'absolute',
                        top: '10%',
                        right: '10%',
                        width: '300px',
                        height: '300px',
                        border: '2px solid #2563eb',
                        borderRadius: '20px',
                        transform: 'rotate(15deg)',
                        opacity: 0.2
                    }}></div>
                    <div style={{
                        position: 'absolute',
                        bottom: '20%',
                        left: '10%',
                        width: '250px',
                        height: '250px',
                        border: '2px solid #ed1c24',
                        borderRadius: '20px',
                        transform: 'rotate(-5deg)',
                        opacity: 0.1
                    }}></div>
                    
                    <div style={{zIndex: 10, textAlign: 'center'}}>
                        <div style={{fontSize: '4rem'}}>🏗️</div>
                        <h4 style={{fontSize: '1.5rem', fontWeight: 800, marginTop: '1rem', color: '#1e293b'}}>BuildNova Intelligence</h4>
                        <div style={{marginTop: '2rem', display: 'flex', gap: '0.5rem'}}>
                             <div style={{width: '60px', height: '8px', background: '#ed1c24', borderRadius: '4px'}}></div>
                             <div style={{width: '60px', height: '8px', background: '#2563eb', borderRadius: '4px'}}></div>
                             <div style={{width: '60px', height: '8px', background: '#10b981', borderRadius: '4px'}}></div>
                        </div>
                    </div>
                </div>
                
                {/* Floating UI Widget */}
                <div style={{
                    position: 'absolute',
                    bottom: '40px',
                    left: '-20px',
                    background: 'white',
                    padding: '1.25rem 2rem',
                    borderRadius: '16px',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                    border: '1px solid #e2e8f0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.5rem'
                }}>
                    <div style={{width: '40px', height: '40px', background: '#2563eb', borderRadius: '8px', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'}}>98%</div>
                    <div>
                        <div style={{fontSize: '0.9rem', fontWeight: 800}}>Project Health</div>
                        <div style={{fontSize: '0.75rem', color: '#64748b'}}>On-schedule delivery</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
