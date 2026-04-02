import React from 'react';
import { Link } from 'react-router-dom';

const CTA = () => {
    return (
        <section className="cta" style={{padding: '6rem 0', background: '#ed1c24', color: 'white', textAlign: 'center'}}>
            <div className="container">
                <h2 style={{fontSize: '3rem', fontWeight: 800, marginBottom: '2.5rem', color: 'white'}}>Construction Management Software <br/>that stands the test of time.</h2>
                <div style={{display: 'flex', gap: '2rem', justifyContent: 'center', alignItems: 'center'}}>
                    <Link to="/signup" className="btn" style={{padding: '1.1rem 3.5rem', fontSize: '1rem', background: 'white', color: '#ed1c24', border: 'none', borderRadius: '4px', textTransform: 'uppercase', fontWeight: 800}}>SIGN UP NOW</Link>
                    <Link to="/pricing" style={{textDecoration: 'none', color: 'white', fontWeight: 700, borderBottom: '2px solid white', fontSize: '1.1rem'}}>View Pricing →</Link>
                </div>
            </div>
        </section>
    );
};

export default CTA;
