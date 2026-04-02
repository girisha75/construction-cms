import React, { useState } from 'react';
import { aiService } from '../services/api';

const HomeDemo = () => {
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [preview, setPreview] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!length || !width || parseFloat(length) <= 0 || parseFloat(width) <= 0) {
      setError('Enter valid plot dimensions > 0');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const response = await aiService.houseDemo({ length: parseFloat(length), width: parseFloat(width) });
      setPreview(response.data.preview);
      setMessage(response.data.message);
      setShowModal(true);
    } catch (err) {
      setError('Demo generation failed. Try again or check backend.');
    }
    setLoading(false);
  };

  return (
    <>
      <section className="home-demo container" style={{padding: '5rem 0', background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)', borderRadius: '20px', margin: '4rem 0'}}>
        <div style={{textAlign: 'center', marginBottom: '3rem'}}>
          <h2 style={{fontSize: '3rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--text-dark)'}}>Try Demo Without Login <span style={{color: 'var(--primary)'}}>🚀</span></h2>
          <p style={{fontSize: '1.25rem', color: 'var(--text-gray)', maxWidth: '600px', margin: '0 auto'}}>Enter your plot dimensions to see AI-generated house design instantly! No signup required.</p>
        </div>
        <form onSubmit={handleSubmit} style={{maxWidth: '500px', margin: '0 auto', display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'end'}}>
          <div>
            <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>Plot Length (m)</label>
            <input 
              type="number" 
              value={length}
              onChange={(e) => setLength(e.target.value)}
              min="1"
              step="0.1"
              style={{padding: '1rem', border: '2px solid var(--border)', borderRadius: '8px', fontSize: '1.1rem', width: '200px'}}
              placeholder="e.g. 12"
            />
          </div>
          <div>
            <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>Plot Width (m)</label>
            <input 
              type="number"
              value={width}
              onChange={(e) => setWidth(e.target.value)}
              min="1"
              step="0.1"
              style={{padding: '1rem', border: '2px solid var(--border)', borderRadius: '8px', fontSize: '1.1rem', width: '200px'}}
              placeholder="e.g. 8"
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            style={{
              padding: '1rem 3rem',
              background: 'var(--primary)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1.1rem',
              fontWeight: 700,
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? 'Generating...' : 'Generate Design'}
          </button>
        </form>
        {error && <p style={{color: 'var(--primary)', textAlign: 'center', marginTop: '1rem', fontWeight: 500}}>{error}</p>}
      </section>

      {showModal && (
        <div className="demo-modal" onClick={() => setShowModal(false)}>
          <div className="demo-modal-content" onClick={(e) => e.stopPropagation()} style={{maxWidth: '800px', maxHeight: '80vh', overflow: 'auto'}}>
            <h3 style={{marginBottom: '1rem', color: 'var(--text-dark)'}}>AI House Design Preview</h3>
            <div style={{marginBottom: '1rem', color: 'var(--text-gray)'}}>{message}</div>
            <div className="demo-svg" style={{textAlign: 'center', marginBottom: '1.5rem'}} 
                 dangerouslySetInnerHTML={{__html: preview}} />
            <button onClick={() => setShowModal(false)} style={{padding: '0.75rem 2rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 600}}>Close</button>
          </div>
        </div>
      )}
    </>
  );
};

export default HomeDemo;
