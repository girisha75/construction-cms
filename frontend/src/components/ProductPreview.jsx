import React from 'react';

const ProductPreview = () => {
  return (
    <section className="product-preview" style={{padding: '15rem 0', background: 'white'}}>
      <div className="container">
        <div className="section-title">
          <div style={{color: 'var(--accent)', fontWeight: 800, marginBottom: '1.5rem', fontSize: '0.9rem'}}>SYSTEM INTERFACES</div>
          <h2 style={{fontSize: '3.5rem', fontWeight: 800, marginBottom: '2rem'}}>Enterprise Interface.</h2>
          <p style={{fontSize: '1.4rem', color: 'var(--text-muted)'}}>High-precision data visualization for construction professionals.</p>
        </div>
        
        <div className="preview-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4rem'}}>
          <div className="preview-card" style={{display: 'flex', flexDirection: 'column', gap: '2rem'}}>
            <div style={{
              height: '400px', 
              background: 'linear-gradient(225deg, #1e293b 0%, #0f172a 100%)', 
              borderRadius: '32px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              border: '1px solid var(--border)',
              color: 'rgba(255,255,255,0.1)',
              fontSize: '1.25rem',
              fontWeight: 800,
              boxShadow: 'var(--shadow-lg)'
            }}>
               BIM RENDERS 🏗️
            </div>
            <div style={{textAlign: 'center'}}>
               <h4 style={{marginBottom: '0.5rem', fontSize: '1.5rem'}}>3D Structural Modeling</h4>
               <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Real-time BIM synchronization for sites.</p>
            </div>
          </div>
          <div className="preview-card" style={{display: 'flex', flexDirection: 'column', gap: '2rem'}}>
             <div style={{
              height: '400px', 
              background: 'linear-gradient(225deg, #2563eb 0%, #1e40af 100%)', 
              borderRadius: '32px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              border: '1px solid var(--border)',
              color: 'rgba(255,255,255,0.1)',
              fontSize: '1.25rem',
              fontWeight: 800,
              boxShadow: 'var(--shadow-lg)'
            }}>
               SUPPLY ANALYTICS 📉
            </div>
            <div style={{textAlign: 'center'}}>
               <h4 style={{marginBottom: '0.5rem', fontSize: '1.5rem'}}>Compliance Dashboard</h4>
               <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Real-time health and safety metrics.</p>
            </div>
          </div>
          <div className="preview-card" style={{display: 'flex', flexDirection: 'column', gap: '2rem'}}>
             <div style={{
              height: '400px', 
              background: 'linear-gradient(225deg, #f8fafc 0%, #f1f5f9 100%)', 
              borderRadius: '32px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              border: '1px solid var(--border)',
              color: 'rgba(0,0,0,0.1)',
              fontSize: '1.25rem',
              fontWeight: 800,
              boxShadow: 'var(--shadow-lg)'
            }}>
               SITE RADAR 🛰️
            </div>
            <div style={{textAlign: 'center'}}>
               <h4 style={{marginBottom: '0.5rem', fontSize: '1.5rem'}}>Global Site Monitoring</h4>
               <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Integrated topography and radar data.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductPreview;
