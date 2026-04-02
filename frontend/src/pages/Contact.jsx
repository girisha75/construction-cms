import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Contact = () => {
    return (
        <div className="contact-page">
            <Navbar />
            <section style={{padding: '15rem 0', background: 'var(--bg-subtle)'}}>
                <div className="container" style={{display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '8rem', alignItems: 'center'}}>
                    <div>
                        <div style={{color: 'var(--accent)', fontWeight: 800, marginBottom: '2rem'}}>COMMUNICATION HUB</div>
                        <h1 style={{fontSize: '4.5rem', marginBottom: '3rem'}}>Connect With Our <br/>Enterprise Hubs.</h1>
                        <p style={{fontSize: '1.4rem', color: 'var(--text-gray)', lineHeight: 1.6, marginBottom: '4rem'}}>
                            Our Sentinel Support Team is available worldwide to facilitate your structural projects.
                        </p>
                        
                        <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '4rem'}}>
                            <div>
                                <h3 style={{fontSize: '1.25rem', fontWeight: 800, marginBottom: '1rem'}}>Global Sales</h3>
                                <p style={{fontSize: '1rem', color: 'var(--text-gray)'}}>sales@buildnova.tech</p>
                                <p style={{fontSize: '1.1rem', fontWeight: 700}}>+1 (800) 455-9032</p>
                            </div>
                            <div>
                                <h3 style={{fontSize: '1.25rem', fontWeight: 800, marginBottom: '1rem'}}>24/7 Security</h3>
                                <p style={{fontSize: '1rem', color: 'var(--text-gray)'}}>sentinel@buildnova.tech</p>
                                <p style={{fontSize: '1.1rem', fontWeight: 700}}>+1 (800) 900-1122</p>
                            </div>
                        </div>
                    </div>
                    
                    <div style={{background: 'white', padding: '5rem', borderRadius: '40px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)'}}>
                        <form style={{display: 'flex', flexDirection: 'column', gap: '2rem'}}>
                            <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem'}}>
                                <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
                                    <label style={{fontSize: '0.85rem', fontWeight: 700, color: '#475569'}}>Full Name</label>
                                    <input type="text" placeholder="e.g. John Doe" style={{padding: '1.1rem 1.5rem', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none'}} />
                                </div>
                                <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
                                    <label style={{fontSize: '0.85rem', fontWeight: 700, color: '#475569'}}>Work Email</label>
                                    <input type="email" placeholder="e.g. john@buildnova.tech" style={{padding: '1.1rem 1.5rem', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none'}} />
                                </div>
                            </div>
                            <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
                                <label style={{fontSize: '0.85rem', fontWeight: 700, color: '#475569'}}>Enterprise Inquiry</label>
                                <textarea placeholder="Describe your structural project requirements..." style={{padding: '1.1rem 1.5rem', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', height: '150px'}}></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{padding: '1.25rem', fontSize: '1rem', width: '100%'}}>SEND PROJECT INQUIRY</button>
                        </form>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default Contact;
