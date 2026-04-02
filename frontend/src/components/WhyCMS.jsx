import React from 'react';

const WhyCMS = () => {
    return (
        <section className="why-cms" style={{padding: '15rem 0', background: 'white'}}>
            <div className="container" style={{display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '8rem', alignItems: 'center'}}>
                <div>
                  <div style={{color: 'var(--accent)', fontWeight: 800, marginBottom: '1.5rem', fontSize: '0.9rem'}}>THE CORE PROBLEM</div>
                  <h2 style={{fontSize: '4rem', fontWeight: 800, marginBottom: '2.5rem'}}>Fragmented Data Is <br/>Destroying Profits.</h2>
                  <p style={{fontSize: '1.3rem', color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '3rem', maxWidth: '500px'}}>The average construction project loses up to 30% of its budget to miscommunication, regulatory delays, and supply chain errors. BuildNova solves this by unifying all stakeholders—architects, engineers, site-teams—under a single, high-precision source of truth.</p>
                  <ul style={{listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                      <li style={{display: 'flex', gap: '1.5rem', alignItems: 'center'}}>
                        <div style={{width: '60px', height: '60px', background: 'var(--accent-soft)', color: 'var(--accent)', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem'}}>🔗</div>
                        <div>
                          <h4 style={{fontSize: '1.25rem', fontWeight: 800}}>Unified Visibility</h4>
                          <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>No more siloed data across teams.</p>
                        </div>
                      </li>
                      <li style={{display: 'flex', gap: '1.5rem', alignItems: 'center'}}>
                        <div style={{width: '60px', height: '60px', background: 'var(--accent-soft)', color: 'var(--accent)', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem'}}>📅</div>
                        <div>
                          <h4 style={{fontSize: '1.25rem', fontWeight: 800}}>Predictive Timelines</h4>
                          <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>AI-driven scheduling to avoid bottlenecks.</p>
                        </div>
                      </li>
                  </ul>
                </div>
                
                <div style={{
                  background: 'linear-gradient(225deg, #eff6ff 0%, #ffffff 100%)', 
                  padding: '5rem', 
                  borderRadius: '100px', 
                  border: '1px solid var(--border)', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '4rem',
                  boxShadow: 'var(--shadow-md)'
                }}>
                  <div style={{padding: '2.5rem', background: 'white', borderRadius: '40px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)'}}>
                    <h3 style={{fontSize: '1.8rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--accent)'}}>35% More Efficiency</h3>
                    <p style={{fontSize: '1.1rem', color: 'var(--text-muted)'}}>Tracked across 400+ Enterprise Units with centralized oversight.</p>
                  </div>
                  <div style={{padding: '2.5rem', background: 'white', borderRadius: '40px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)', transform: 'translateX(-40px)'}}>
                    <h3 style={{fontSize: '1.8rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--accent)'}}>0.2% Error Margin</h3>
                    <p style={{fontSize: '1.1rem', color: 'var(--text-muted)'}}>Precision in supply-chain and structural execution.</p>
                  </div>
                </div>
            </div>
        </section>
    );
};

export default WhyCMS;
