import React from 'react';
import Sidebar from '../components/Sidebar';

const Budget = () => {
    return (
        <div style={{display: 'flex', minHeight: '100vh', background: 'var(--bg-subtle)'}}>
            <Sidebar />
            <main style={{flex: 1, padding: '3.5rem'}}>
                <header style={{marginBottom: '4rem'}}>
                    <div style={{color: 'var(--primary)', fontWeight: 800, fontSize: '0.8rem', letterSpacing: '0.15em', marginBottom: '0.5rem'}}>FINANCIALS HUB</div>
                    <h1 style={{fontSize: '2.5rem', fontWeight: 800}}>Budget Analysis</h1>
                    <p style={{color: 'var(--text-muted)'}}>Predictive cost tracking and structural expenditure management.</p>
                </header>

                <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '3rem', marginBottom: '4rem'}}>
                    <div className="glass" style={{padding: '3rem', background: 'white', borderRadius: '32px', border: '1px solid var(--border)'}}>
                        <h3 style={{fontSize: '1.5rem', fontWeight: 800, marginBottom: '2rem'}}>Expenditure Breakdown</h3>
                        <div style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                            <div style={{background: 'var(--bg-subtle)', padding: '1.5rem', borderRadius: '16px', display: 'flex', justifyContent: 'space-between'}}>
                                <span style={{fontWeight: 700}}>Structural Materials</span>
                                <span style={{color: 'var(--primary)', fontWeight: 900}}>$1.2M</span>
                            </div>
                            <div style={{background: 'var(--bg-subtle)', padding: '1.5rem', borderRadius: '16px', display: 'flex', justifyContent: 'space-between'}}>
                                <span style={{fontWeight: 700}}>Verified Engineering Labor</span>
                                <span style={{color: 'var(--primary)', fontWeight: 900}}>$450K</span>
                            </div>
                            <div style={{background: 'var(--bg-subtle)', padding: '1.5rem', borderRadius: '16px', display: 'flex', justifyContent: 'space-between'}}>
                                <span style={{fontWeight: 700}}>Site Logistics & Safety</span>
                                <span style={{color: 'var(--primary)', fontWeight: 900}}>$220K</span>
                            </div>
                        </div>
                    </div>

                    <div className="glass" style={{padding: '3rem', background: 'white', borderRadius: '32px', border: '1px solid var(--border)', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                        <div style={{fontSize: '4rem', marginBottom: '1.5rem'}}>💹</div>
                        <h3 style={{fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem'}}>Predictive Cost Analysis</h3>
                        <p style={{color: 'var(--text-muted)', marginBottom: '2.5rem'}}>BuildNova AI is forecasting a 5.2% material cost variance for Q3 structural projects.</p>
                        <button className="btn btn-primary" style={{width: '100%', padding: '1.25rem'}}>Initialize Cost Audit →</button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Budget;
