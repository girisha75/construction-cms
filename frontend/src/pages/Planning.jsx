import React from 'react';
import Sidebar from '../components/Sidebar';

const Planning = () => {
    const resources = [
        { type: 'Concrete Batching Site', status: 'Optimal', load: '65%', health: '98%' },
        { type: 'Tower Crane System X', status: 'Maintenance', load: '0%', health: '45%' },
        { type: 'Structural Steel Supply', status: 'At Risk', load: '92%', health: '70%' },
        { type: 'Bio-Metric Site Gate', status: 'Optimal', load: '12%', health: '100%' }
    ];

    return (
        <div style={{display: 'flex', minHeight: '100vh', background: 'var(--bg-subtle)'}}>
            <Sidebar />
            <main style={{flex: 1, padding: '3.5rem'}}>
                <header style={{marginBottom: '4rem'}}>
                    <div style={{color: 'var(--primary)', fontWeight: 800, fontSize: '0.8rem', letterSpacing: '0.15em', marginBottom: '0.5rem'}}>LOGISTICS & CALIBRATION</div>
                    <h1 style={{fontSize: '2.5rem', fontWeight: 800}}>Resource Planning</h1>
                    <p style={{color: 'var(--text-muted)'}}>Precision telemetry for structural hardware and raw material management.</p>
                </header>

                <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', marginBottom: '4rem'}}>
                    {resources.map((res, i) => (
                        <div key={i} className="glass" style={{padding: '2rem', background: 'white', borderRadius: '24px', border: '1px solid var(--border)'}}>
                            <div style={{fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '1rem', textTransform: 'uppercase'}}>{res.type}</div>
                            <div style={{fontSize: '1.75rem', fontWeight: 900, marginBottom: '0.5rem'}}>{res.load}</div>
                            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600}}>
                                <span style={{color: 'var(--text-muted)'}}>Node Health:</span>
                                <span style={{color: parseInt(res.health) > 80 ? '#10b981' : '#e11d48'}}>{res.health}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="glass" style={{padding: '3.5rem', background: 'white', borderRadius: '32px', border: '1px solid var(--border)', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem'}}>
                    <div>
                        <h3 style={{fontSize: '1.5rem', fontWeight: 800, marginBottom: '2rem'}}>Supply Chain Integrity Feed</h3>
                        <div style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                            {[1, 2, 3].map(i => (
                                <div key={i} style={{padding: '1.5rem', background: 'var(--bg-subtle)', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                    <div style={{display: 'flex', gap: '1.25rem', alignItems: 'center'}}>
                                        <div style={{width: '10px', height: '10px', background: i === 3 ? '#e11d48' : '#10b981', borderRadius: '50%'}}></div>
                                        <div>
                                            <div style={{fontWeight: 700, fontSize: '0.95rem'}}>Shipment Node #{i*244}</div>
                                            <div style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}>Updated: {i*10} mins ago</div>
                                        </div>
                                    </div>
                                    <span style={{fontSize: '0.85rem', fontWeight: 800}}>TRACKING</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <div style={{background: '#f8fafc', padding: '3.5rem', borderRadius: '24px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                         <div style={{fontSize: '4rem', marginBottom: '1.5rem'}}>📈</div>
                         <h4 style={{fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem'}}>Hardware Lifecycle Monitoring</h4>
                         <p style={{fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '3rem'}}>Automatic telemetry alerts for structural machinery wear and tear.</p>
                         <button className="btn btn-secondary" style={{width: '100%', padding: '1.25rem'}}>Configure Alerts</button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Planning;
