import React from 'react';

const benefits = [
  { title: '25% Cost Optimization', text: 'AI-driven material sourcing and resource scheduling significantly reducing overhead.' },
  { title: '3x Faster Compliance', text: 'Automated regulatory verification reducing approval bottlenecks and delays.' },
  { title: '99.8% Project Accuracy', text: 'High-precision BIM data and real-time site mapping avoiding costly errors.' }
];

const Benefits = () => {
  return (
    <section id="benefits" style={{background: 'var(--primary)', color: 'white', padding: '15rem 0', overflow: 'hidden', position: 'relative'}}>
      {/* Dynamic Background Element */}
      <div style={{position: 'absolute', top: '0', right: '0', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(37, 99, 235, 0.1) 0%, transparent 70%)', zIndex: 0}}></div>
      
      <div className="container" style={{position: 'relative', zIndex: 10}}>
        <div className="section-title">
          <div style={{color: 'var(--accent)', fontWeight: 800, marginBottom: '1.5rem', fontSize: '0.9rem'}}>SYSTEM ADVANTAGES</div>
          <h2 style={{color: 'white', fontSize: '4.5rem', fontWeight: 800}}>Measurable Success.</h2>
          <p style={{color: '#94a3b8', fontSize: '1.6rem', lineHeight: 1.6, maxWidth: '800px'}}>BuildNova is more than a tool—it's your Enterprise Asset for maximizing the ROI of every square foot.</p>
        </div>
        
        <div className="benefits-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4rem', marginTop: '6rem'}}>
          {benefits.map((benefit, i) => (
            <div key={i} className="benefit-item" style={{display: 'flex', flexDirection: 'column', gap: '2rem'}}>
              <div style={{fontSize: '3rem', fontWeight: 800, color: 'var(--accent)'}}>{benefit.title}</div>
              <p style={{fontSize: '1.1rem', color: '#cbd5e1', lineHeight: 1.8, maxWidth: '350px'}}>{benefit.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
