import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const About = () => {
    return (
        <div className="about-page">
            <Navbar />
            <section className="about-hero" style={{padding: '15rem 0', background: 'var(--primary)', color: 'white'}}>
                <div className="container">
                    <div style={{color: 'var(--accent)', fontWeight: 800, marginBottom: '2rem'}}>OUR IDENTITY</div>
                    <h1 style={{color: 'white', marginBottom: '3rem'}}>Standardizing Modern Success.</h1>
                    <p style={{fontSize: '1.6rem', color: '#94a3b8', maxWidth: '800px', lineHeight: 1.6}}>
                        BuildNova was founded on a single premise: that the world's most complex projects deserve the world's most precise management system.
                    </p>
                </div>
            </section>
            
            <section style={{padding: '12rem 0', background: 'white'}}>
                <div className="container" style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8rem'}}>
                    <div>
                        <h2 style={{fontSize: '3rem', marginBottom: '2rem'}}>The Vision.</h2>
                        <p style={{fontSize: '1.25rem', color: 'var(--text-gray)', lineHeight: 1.8}}>
                            We believe construction is the foundation of civilization. By unifying BIM data, supply chain integrity, and structural biometrics into a single OS, we empower engineers to build better, faster, and more safely than ever before.
                        </p>
                    </div>
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '3rem'}}>
                        <div style={{padding: '2rem', background: 'var(--bg-subtle)', borderRadius: '24px'}}>
                            <div style={{fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)', marginBottom: '1rem'}}>$4.5B</div>
                            <p style={{fontSize: '0.9rem', color: 'var(--text-gray)', fontWeight: 600}}>Capital Managed</p>
                        </div>
                        <div style={{padding: '2rem', background: 'var(--bg-subtle)', borderRadius: '24px'}}>
                            <div style={{fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)', marginBottom: '1rem'}}>1.2K</div>
                            <p style={{fontSize: '0.9rem', color: 'var(--text-gray)', fontWeight: 600}}>Enterprises Scaled</p>
                        </div>
                        <div style={{padding: '2rem', background: 'var(--bg-subtle)', borderRadius: '24px'}}>
                            <div style={{fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)', marginBottom: '1rem'}}>99.8%</div>
                            <p style={{fontSize: '0.9rem', color: 'var(--text-gray)', fontWeight: 600}}>Structural Accuracy</p>
                        </div>
                        <div style={{padding: '2rem', background: 'var(--bg-subtle)', borderRadius: '24px'}}>
                            <div style={{fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)', marginBottom: '1rem'}}>24/7</div>
                            <p style={{fontSize: '0.9rem', color: 'var(--text-gray)', fontWeight: 600}}>Global Support</p>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default About;
