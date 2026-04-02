import React from 'react';

const featureData = [
  {
    title: 'Precision BIM (Level 3) Sync',
    text: 'Move beyond basic 3D. Our Level 4 BIM integration allows for real-time collaboration across all architectural, structural, and mechanical disciplines simultaneously. Changes in site ground-data automatically update structural tolerances across your entire model.',
    icon: '🏗️'
  },
  {
    title: 'Autonomous Regulatory Engine',
    text: 'Our AI engine is pre-loaded with local zoning laws, ISO safety standards, and environmental regulations. It performs a phase-by-phase audit of your project blueprints to ensure 100% legal compliance before a single brick is laid, saving weeks of approval time.',
    icon: '⚙️'
  },
  {
    title: 'Predictive Supply Chain Grid',
    text: 'Stop reacting to market fluctuations. BuildNova tracks global material costs and local availability in real-time. The system automatically shifts procurement schedules based on predictive analytics of steel, concrete, and timber price indexes.',
    icon: '📊'
  },
  {
    title: 'Site-Radar & Structural Telemetry',
    text: 'Integrate drone site-mapping and IoT soil sensors directly into your dashboard. Our telemetry engine monitors structural load distribution during every phase of construction, providing early warning alerts for any ground-shift or load-imbalance.',
    icon: '🛡️'
  }
];

const Features = () => {
  return (
    <section id="features" className="features" style={{background: 'var(--bg-subtle)', padding: '15rem 0'}}>
      <div className="container">
        <div className="section-title">
          <div style={{color: 'var(--accent)', fontWeight: 800, marginBottom: '1.5rem', fontSize: '0.9rem', textTransform: 'uppercase'}}>The Enterprise Ecosystem</div>
          <h2 style={{fontSize: '4rem', fontWeight: 800, marginBottom: '2.5rem', lineHeight: 1}}>Systematizing Project <br/>Success Through Data.</h2>
          <p style={{fontSize: '1.4rem', color: 'var(--text-muted)', maxWidth: '800px'}}>BuildNova is more than a management tool—it's the advanced operating system for the entire construction lifecycle, unifying fragmented teams under a single source of truth.</p>
        </div>
        
        <div className="features-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '4rem'}}>
          {featureData.map((feature, idx) => (
            <div key={idx} className="feature-card glass" style={{padding: '4.5rem', borderRadius: '50px', border: '1px solid var(--border)', background: 'white', position: 'relative', overflow: 'hidden'}}>
               {/* Detail Grid */}
               <div style={{fontSize: '3.5rem', marginBottom: '3rem'}}>{feature.icon}</div>
               <h3 style={{fontSize: '2rem', fontWeight: 800, marginBottom: '2rem'}}>{feature.title}</h3>
               <p style={{fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '2rem'}}>{feature.text}</p>
               <ul style={{display: 'flex', flexWrap: 'wrap', gap: '1rem', listStyle: 'none'}}>
                  <li style={{fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent)'}}>#SmartConstruction</li>
                  <li style={{fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent)'}}>#BIMLevel4</li>
                  <li style={{fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent)'}}>#TechBuild</li>
               </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
