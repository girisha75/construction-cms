import React from 'react';

const steps = [
  { id: '01', title: 'Site Mapping & Topography', text: 'Real-time data ingestion for precision ground analysis.', icon: '🛰️' },
  { id: '02', title: 'Architectural Data Design', text: 'AI-assisted generation of engineering-grade blueprints.', icon: '📐' },
  { id: '03', title: 'BIM Supply Chain Sync', text: 'Automated procurement integrated with project phases.', icon: '🔗' },
  { id: '04', title: 'Execution & Compliance', text: 'Phase-by-phase verification and structural oversight.', icon: '🏗️' }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" style={{backgroundColor: 'white', padding: '15rem 0'}}>
      <div className="container">
        <div className="section-title">
          <div style={{color: 'var(--accent)', fontWeight: 800, marginBottom: '1.5rem', fontSize: '0.9rem'}}>SYSTEM WORKFLOW</div>
          <h2 style={{fontSize: '3.5rem', fontWeight: 800}}>From Land to Asset.</h2>
          <p style={{fontSize: '1.4rem', color: 'var(--text-muted)'}}>Integrated construction lifecycle management.</p>
        </div>
        
        <div className="steps-container" style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '4rem'}}>
          {steps.map((step) => (
            <div key={step.id} style={{position: 'relative', display: 'flex', flexDirection: 'column', gap: '2rem'}}>
              <div style={{fontSize: '6rem', fontWeight: 900, color: '#f1f5f9', position: 'absolute', top: '-4rem', left: '-1rem', zIndex: -1}}>{step.id}</div>
              <div style={{fontSize: '3rem'}}>{step.icon}</div>
              <div>
                <h3 style={{fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem'}}>{step.title}</h3>
                <p style={{color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.6}}>{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
