import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Pricing = () => {
    const [billing, setBilling] = useState('annually');

    const tiers = [
        {
            name: 'Professional',
            desc: 'For small engineering firms and solo architects.',
            price: billing === 'annually' ? '49' : '59',
            features: ['5 Active Projects', 'BIM Level 1 Sync', 'Basic Inventory Tracker', 'Email Support'],
            button: 'START FREE TRIAL',
            popular: false
        },
        {
            name: 'Premium',
            desc: 'The best Choice for growing construction teams.',
            price: billing === 'annually' ? '99' : '119',
            features: ['Unlimited Projects', 'BIM Level 3 Sync', 'Predictive Supply Chain', 'Priority 24/7 Support', 'Custom Dashboard Widgets'],
            button: 'GET STARTED',
            popular: true
        },
        {
            name: 'Enterprise',
            desc: 'Maximum security and structural precision.',
            price: 'Custom',
            features: ['Global Site Monitoring', 'BIM Level 4 Collaboration', 'Sentinel Biometric MFA', 'Dedicated Success Manager', 'Custom API Integration'],
            button: 'CONTACT SALES',
            popular: false
        }
    ];

    return (
        <div className="pricing-page">
            <Navbar />
            <section style={{padding: '12rem 0 8rem', background: 'var(--bg-subtle)', textAlign: 'center'}}>
                <div className="container">
                    <h1 style={{fontSize: '4rem', fontWeight: 800, marginBottom: '2rem'}}>Simple Pricing. No Surprises.</h1>
                    <p style={{fontSize: '1.25rem', color: 'var(--text-gray)', marginBottom: '4rem'}}>Choose the structural management plan that fits your vision.</p>
                    
                    {/* Billing Toggle */}
                    <div style={{display: 'flex', gap: '1rem', justifyContent: 'center', alignItems: 'center', marginBottom: '6rem'}}>
                        <span style={{fontWeight: 700, color: billing === 'monthly' ? 'var(--primary)' : 'var(--text-gray)'}}>Monthly</span>
                        <div onClick={() => setBilling(billing === 'annually' ? 'monthly' : 'annually')} style={{width: '60px', height: '30px', background: 'white', border: '1px solid var(--border)', borderRadius: '20px', position: 'relative', cursor: 'pointer', padding: '3px'}}>
                             <div style={{width: '24px', height: '24px', background: 'var(--primary)', borderRadius: '50%', position: 'absolute', transition: 'left 0.2s', left: billing === 'annually' ? '32px' : '3px'}}></div>
                        </div>
                        <span style={{fontWeight: 700, color: billing === 'annually' ? 'var(--primary)' : 'var(--text-gray)'}}>Annually <span style={{fontSize: '0.7rem', background: '#dcfce7', color: '#166534', padding: '0.2rem 0.5rem', borderRadius: '4px', marginLeft: '0.5rem'}}>SAVE 20%</span></span>
                    </div>
                    
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2.5rem', maxWidth: '1200px', margin: '0 auto'}}>
                        {tiers.map((tier, i) => (
                            <div key={i} style={{
                                background: 'white', 
                                padding: '4rem 3rem', 
                                borderRadius: '32px', 
                                boxShadow: tier.popular ? 'var(--shadow-lg)' : 'none',
                                border: tier.popular ? '2px solid var(--primary)' : '1px solid var(--border)',
                                position: 'relative',
                                textAlign: 'left',
                                display: 'flex',
                                flexDirection: 'column'
                            }}>
                                {tier.popular && <div style={{position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)', background: 'var(--primary)', color: 'white', padding: '0.4rem 1.5rem', borderRadius: '100px', fontSize: '0.8rem', fontWeight: 900}}>MOST POPULAR</div>}
                                <h3 style={{fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem'}}>{tier.name}</h3>
                                <p style={{fontSize: '0.9rem', color: 'var(--text-gray)', marginBottom: '2.5rem', height: '40px'}}>{tier.desc}</p>
                                
                                <div style={{marginBottom: '3rem'}}>
                                    <span style={{fontSize: '3.5rem', fontWeight: 800, color: 'var(--primary)'}}>{tier.price === 'Custom' ? 'Custom' : `$${tier.price}`}</span>
                                    {tier.price !== 'Custom' && <span style={{fontSize: '1.1rem', color: 'var(--text-gray)'}}> /mo</span>}
                                </div>
                                
                                <ul style={{listStyle: 'none', padding: 0, margin: '0 0 3.5rem 0', flex: 1}}>
                                    {tier.features.map((f, idx) => (
                                        <li key={idx} style={{marginBottom: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.95rem', fontWeight: 500}}>
                                            <span style={{color: 'var(--primary)'}}>✓</span> {f}
                                        </li>
                                    ))}
                                </ul>
                                
                                <button className="btn btn-primary" style={{width: '100%', padding: '1rem', background: tier.popular ? 'var(--primary)' : 'white', color: tier.popular ? 'white' : 'var(--primary)', border: '2px solid var(--primary)'}}>{tier.button}</button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            <section style={{padding: '10rem 0', textAlign: 'center'}}>
                <div className="container">
                   <h2 style={{fontSize: '2.5rem', fontWeight: 800, marginBottom: '2rem'}}>Trust the Precision.</h2>
                   <p style={{fontSize: '1.25rem', color: 'var(--text-gray)', maxWidth: '600px', margin: '0 auto'}}>Over 1,200 firms globally use BuildNova to manage their capital and structural integrity.</p>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default Pricing;
