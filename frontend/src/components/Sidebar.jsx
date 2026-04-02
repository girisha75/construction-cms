import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ dark }) => {
    const location = useLocation();

    const sections = [
        {
            title: 'COMMAND CENTRAL',
            items: [
                { icon: '📊', label: 'Global Dashboard', path: '/dashboard' },
                { icon: '🏗️', label: 'Structural Hub', path: '/projects' },
                { icon: '👷', label: 'Engineer Finder', path: '/engineers' },
                { icon: '🤖', label: 'AI Design Core', path: '/ai-design' }
            ]
        },
        {
            title: 'SYSTEM GOVERNANCE',
            items: [
                { icon: '🏢', label: 'Company Setup', path: '/company-setup' },
                { icon: '🌍', label: 'Global Tax/Rule', path: '/global-tax' },
                { icon: '📜', label: 'Audit & Trace', path: '/audit-trace' }
            ]
        },
        {
            title: 'MASTER CONTROL',
            items: [
                { icon: '✍️', label: 'Approval Hub', path: '/approvals' },
                { icon: '🛡️', label: 'Security Hub', path: '/security' },
                { icon: '🔒', label: 'Payment Lock', path: '/payment-lock' },
                { icon: '🚨', label: 'Emergency Override', path: '/emergency-override' }
            ]
        },
        {
            title: 'FINANCIAL NODES',
            items: [
                { icon: '📅', label: 'Resource Planning', path: '/planning' },
                { icon: '📉', label: 'Budget Analysis', path: '/budget' }
            ]
        },
        {
            title: 'CMS ADMIN',
            items: [
                { icon: '🎨', label: 'Site Settings', path: '/cms' },
                { icon: '📄', label: 'Page Builder', path: '/cms/page-builder' },
                { icon: '👥', label: 'User Management', path: '/users' }
            ]
        }
    ];

    const sidebarStyle = {
        width: '340px', 
        background: dark ? '#020617' : 'white', 
        borderRight: dark ? '1px solid #1e293b' : '1px solid #e2e8f0', 
        padding: '2.5rem', 
        display: 'flex', 
        flexDirection: 'column',
        gap: '3rem',
        position: 'sticky',
        top: 0,
        height: '100vh',
        overflowY: 'auto'
    };

    return (
        <aside style={sidebarStyle}>
            <Link to="/" style={{textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '1rem'}}>
                <div style={{width: '36px', height: '36px', background: '#ed1c24', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 900, fontSize: '1.2rem'}}>B</div>
                <span style={{fontSize: '1.5rem', fontWeight: 900, color: dark ? 'white' : '#020617', letterSpacing: '-0.02em'}}>BuildNova</span>
            </Link>

            <div style={{display: 'flex', flexDirection: 'column', gap: '3rem', flex: 1}}>
                {sections.map((section, idx) => (
                    <div key={idx}>
                        <div style={{fontSize: '0.7rem', fontWeight: 900, color: dark ? '#64748b' : '#94a3b8', letterSpacing: '0.15em', marginBottom: '1.5rem', paddingLeft: '1rem'}}>
                            {section.title}
                        </div>
                        <nav style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
                            {section.items.map((item, i) => (
                                <Link 
                                    key={i} 
                                    to={item.path} 
                                    style={{
                                        display: 'flex', 
                                        alignItems: 'center', 
                                        gap: '1rem', 
                                        padding: '0.85rem 1.25rem', 
                                        borderRadius: '12px', 
                                        textDecoration: 'none', 
                                        color: location.pathname === item.path ? (dark ? 'white' : '#ed1c24') : (dark ? '#94a3b8' : '#64748b'),
                                        background: location.pathname === item.path ? (dark ? '#1e293b' : '#fef2f2') : 'transparent',
                                        fontWeight: 700,
                                        fontSize: '0.9rem',
                                        transition: 'all 0.2s',
                                        border: location.pathname === item.path && !dark ? '1px solid #fee2e2' : '1px solid transparent'
                                    }}
                                >
                                    <span style={{fontSize: '1.25rem'}}>{item.icon}</span>
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                    </div>
                ))}
            </div>

            <div style={{padding: '2rem', background: dark ? '#0f172a' : '#f8fafc', borderRadius: '24px', border: dark ? '1px solid #1e293b' : '1px solid #e2e8f0'}}>
                <div style={{fontSize: '0.75rem', fontWeight: 900, color: '#ed1c24', marginBottom: '0.5rem'}}>SENTINEL CORE v5.0</div>
                <p style={{fontSize: '0.7rem', color: '#64748b', lineHeight: 1.5, margin: 0}}>Owner Master Authority Active. All structural nodes validated.</p>
            </div>
        </aside>
    );
};

export default Sidebar;
