import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Dropdown = ({ title, items, color = 'var(--text-dark)', grid = false }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div 
            style={{position: 'relative'}} 
            onMouseEnter={() => setIsOpen(true)} 
            onMouseLeave={() => setIsOpen(false)}
        >
            <a href={`#${title.toLowerCase()}`} style={{textDecoration: 'none', color, transition: 'var(--transition)', display: 'flex', alignItems: 'center', gap: '0.25rem', padding: '0.5rem 0'}}>
                {title} <span style={{fontSize: '0.7rem', color: '#ed1c24'}}>⌵</span>
            </a>
            {isOpen && (
                <div style={{
                    position: 'absolute', 
                    top: '100%', 
                    left: '-20px', 
                    background: 'white', 
                    boxShadow: 'var(--shadow-lg)', 
                    borderRadius: '12px', 
                    padding: '2rem', 
                    width: grid ? '600px' : '320px', 
                    zIndex: 2100,
                    border: '1px solid var(--border)',
                    marginTop: '0.5rem',
                    animation: 'fadeIn 0.2s ease-out'
                }}>
                    <div style={{display: 'grid', gridTemplateColumns: grid ? 'repeat(2, 1fr)' : '1fr', gap: '1.5rem'}}>
                        {items.map((item, i) => (
                            <a key={i} href={item.path} style={{textDecoration: 'none', color: 'var(--text-dark)', display: 'flex', gap: '1.25rem', alignItems: 'flex-start'}}>
                                <div style={{width: '8px', height: '8px', background: '#ed1c24', borderRadius: '50%', marginTop: '0.4rem'}}></div>
                                <div>
                                    <div style={{fontWeight: 800, fontSize: '0.95rem', marginBottom: '0.25rem'}}>{item.label}</div>
                                    <div style={{fontSize: '0.8rem', color: 'var(--text-gray)', lineHeight: 1.4}}>{item.desc}</div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const Navbar = () => {
    const categories = {
        allProducts: [
            { label: 'BuildNova Projects Plus', desc: 'Comprehensive enterprise-grade management.', path: '/projects' },
            { label: 'Sprints (Agile Site)', desc: 'For rapid site execution and tracking.', path: '/sprints' },
            { label: 'BuildNova CRM', desc: 'Seamless stakeholder & client relations.', path: '/crm' },
            { label: 'Creator App Builder', desc: 'Custom construction automation tools.', path: '/creator' },
            { label: 'Inventory Control', desc: 'Real-time supply chain oversight.', path: '/inventory' },
            { label: 'BIM Analyzer', desc: '3D structural data analytics.', path: '/bim' }
        ],
        solutions: [
            { label: 'Residential Construction', desc: 'Private estates, villas, and housing units.', path: '/residential' },
            { label: 'Commercial Towers', desc: 'Skyscrapers & office infrastructure.', path: '/commercial' },
            { label: 'Industrial Facilities', desc: 'Precision manufacturing plants & tech-hubs.', path: '/industrial' },
            { label: 'Infrastructure & Civil', desc: 'Bridges, roads, and large-scale public works.', path: '/infrastructure' }
        ],
        features: [
            { label: 'BIM Level 4 Sync', desc: 'Next-gen real-time structural synchronization.', path: '/features/bim' },
            { label: 'AI Risk Prediction', desc: 'Advanced cost-benefit & safety auditing.', path: '/features/ai' },
            { label: 'Supply Chain Hub', desc: 'Automated procurement integrated with BIM.', path: '/features/supply' },
            { label: 'Regulatory Compliance', desc: 'AI-monitored zoning & safety verification.', path: '/features/compliance' }
        ],
        resources: [
            { label: 'Technical Documentation', desc: 'Full architecture and API developer guides.', path: '/docs' },
            { label: 'Community Hub', desc: 'Connect with 12k+ BuildNova professionals.', path: '/community' },
            { label: 'Enterprise Academy', desc: 'Certification and professional training paths.', path: '/academy' },
            { label: 'Help & Knowledge Center', desc: 'Instant support and technical insights.', path: '/help' }
        ]
    };

    return (
        <div className="navbar-wrapper">
            {/* Top Layer: Corporate Ecosystem & Tools */}
            <div className="container nav-top" style={{paddingRight: '0'}}>
                <div style={{display: 'flex', gap: '2rem', alignItems: 'center'}}>
                    <div className="logo" style={{fontSize: '1.2rem', fontWeight: 900, color: '#ed1c24'}}>BuildNova</div>
                    <a href="/projects" style={{color: 'var(--text-gray)', fontWeight: 600}}>Projects Plus</a>
                    <a href="/sprints" style={{color: 'var(--text-gray)', fontWeight: 600}}>Sprints</a>
                    <a href="/crm" style={{color: 'var(--text-gray)', fontWeight: 600}}>CRM</a>
                    <a href="/creator" style={{color: 'var(--text-gray)', fontWeight: 600}}>Creator</a>
                    <span style={{color: '#e2e8f0'}}>|</span>
                    <Dropdown title="All Products" items={categories.allProducts} grid={true} />
                </div>
                <div style={{marginLeft: 'auto', display: 'flex', gap: '1.8rem', alignItems: 'center'}}>
                    <span style={{cursor: 'pointer', opacity: 0.6}}>🔍</span>
                    <span style={{cursor: 'pointer', fontSize: '0.85rem', fontWeight: 700}}>English</span>
                    <Link to="/login" style={{textDecoration: 'none', color: '#ed1c24', fontWeight: 800}}>Sign In</Link>
                    <Link to="/signup" className="btn btn-primary" style={{padding: '0.5rem 1.25rem', fontSize: '0.75rem', borderRadius: '4px', textTransform: 'uppercase'}}>Get Started</Link>
                </div>
            </div>

            {/* Bottom Layer: Specialized Management Branding */}
            <div className="container nav-bottom">
                <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                    <div style={{width: '32px', height: '32px', background: 'linear-gradient(135deg, #ed1c24, #c31018)', borderRadius: '6px', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'}}>BN</div>
                    <span style={{fontSize: '1.4rem', fontWeight: 800}}>BuildNova <span style={{color: 'var(--text-gray)', fontWeight: 400}}>Projects</span></span>
                </div>
                <ul className="nav-links" style={{paddingLeft: '4rem', display: 'flex', gap: '2.5rem'}}>
                    <li><Dropdown title="Solutions" items={categories.solutions} grid={true} /></li>
                    <li><Dropdown title="Features" items={categories.features} /></li>
                    <li><a href="#customers" style={{fontWeight: 700}}>Customers</a></li>
                    <li><a href="#pricing" style={{fontWeight: 700}}>Pricing</a></li>
                    <li><Dropdown title="Resources" items={categories.resources} /></li>
                    <li><a href="/request-demo" style={{color: '#ed1c24', border: '1px solid #ed1c24', padding: '0.5rem 1.25rem', borderRadius: '4px', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.8rem'}}>Request Demo</a></li>
                </ul>
            </div>
            
            <style>{`
                @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
            `}</style>
        </div>
    );
};

export default Navbar;
