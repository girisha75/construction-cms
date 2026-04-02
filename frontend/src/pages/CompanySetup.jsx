import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';

const CompanySetup = () => {
    const [groupName, setGroupName] = useState('BuildNova Technologies Group');
    const [ownership, setOwnership] = useState('Private Trust');

    const companies = [
        { code: 'BN-IND-01', name: 'BuildNova Infra Pvt Ltd', type: 'Pvt Ltd', country: 'India', status: 'Active' },
        { code: 'BN-USA-02', name: 'BuildNova North America Inc', type: 'LLC', country: 'USA', status: 'Active' }
    ];

    return (
        <div style={{display: 'flex', minHeight: '100vh', background: '#f8fafc'}}>
            <Sidebar />
            <main style={{flex: 1, padding: '4rem'}}>
                <header style={{marginBottom: '4rem'}}>
                    <div style={{color: '#ed1c24', fontWeight: 800, fontSize: '0.8rem', letterSpacing: '0.15em', marginBottom: '1rem'}}>SYSTEM MASTER CONFIGURATION</div>
                    <h1 style={{fontSize: '2.5rem', fontWeight: 800}}>Company & Group Architecture</h1>
                    <p style={{color: '#64748b', fontSize: '1.1rem', marginTop: '0.5rem', maxWidth: '800px'}}>Define Group holdings, legal entities, and inheritance rules for global structural governance.</p>
                </header>

                <div style={{display: 'grid', gridTemplateColumns: '1.2fr 2fr', gap: '4rem'}}>
                    
                    {/* GROUP MASTER SETUP */}
                    <div>
                        <div style={{background: 'white', padding: '3rem', borderRadius: '32px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)'}}>
                             <h3 style={{fontSize: '1.25rem', fontWeight: 900, marginBottom: '2.5rem'}}>Group Master Setup</h3>
                             
                             <div style={{marginBottom: '2rem'}}>
                                 <label style={{fontSize: '0.7rem', fontWeight: 900, color: '#94a3b8', display: 'block', marginBottom: '0.75rem', letterSpacing: '0.1em'}}>GROUP NAME</label>
                                 <input type="text" value={groupName} onChange={(e) => setGroupName(e.target.value)} style={{width: '100%', padding: '1.25rem', borderRadius: '12px', border: '2px solid #f1f5f9', fontWeight: 700, fontSize: '1rem'}} />
                             </div>

                             <div style={{marginBottom: '2rem'}}>
                                 <label style={{fontSize: '0.7rem', fontWeight: 900, color: '#94a3b8', display: 'block', marginBottom: '0.75rem', letterSpacing: '0.1em'}}>OWNERSHIP TYPE</label>
                                 <select value={ownership} onChange={(e) => setOwnership(e.target.value)} style={{width: '100%', padding: '1.25rem', borderRadius: '12px', border: '2px solid #f1f5f9', fontWeight: 700, fontSize: '1rem'}}>
                                     <option>Private Trust</option>
                                     <option>Public Offering</option>
                                     <option>Joint Venture</option>
                                 </select>
                             </div>

                             <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '3rem'}}>
                                 <div>
                                     <label style={{fontSize: '0.65rem', fontWeight: 900, color: '#94a3b8', display: 'block', marginBottom: '0.5rem'}}>BASE CURRENCY</label>
                                     <div style={{fontWeight: 800, fontSize: '1.1rem'}}>USD ($)</div>
                                 </div>
                                 <div>
                                     <label style={{fontSize: '0.65rem', fontWeight: 900, color: '#94a3b8', display: 'block', marginBottom: '0.5rem'}}>FISCAL YEAR</label>
                                     <div style={{fontWeight: 800, fontSize: '1.1rem'}}>MAR - APR</div>
                                 </div>
                             </div>

                             <label style={{display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', marginBottom: '1.5rem'}}>
                                 <input type="checkbox" defaultChecked style={{width: '20px', height: '20px', accentColor: '#ed1c24'}} />
                                 <span style={{fontSize: '0.9rem', fontWeight: 700, color: '#1e293b'}}>Inherit Global Payment Lock</span>
                             </label>
                             <label style={{display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', marginBottom: '3rem'}}>
                                 <input type="checkbox" defaultChecked style={{width: '20px', height: '20px', accentColor: '#ed1c24'}} />
                                 <span style={{fontSize: '0.9rem', fontWeight: 700, color: '#1e293b'}}>Inherit Owner Approval Rules</span>
                             </label>

                             <button className="btn btn-primary" style={{width: '100%', padding: '1.25rem', borderRadius: '16px', fontWeight: 900, background: '#ed1c24', border: 'none', color: 'white'}}>UPDATE GROUP STRUCTURE</button>
                        </div>
                    </div>

                    {/* COMPANY MASTER GRID */}
                    <div>
                        <div style={{background: 'white', borderRadius: '32px', border: '1px solid #e1e8f0', overflow: 'hidden', boxShadow: 'var(--shadow-sm)'}}>
                             <div style={{padding: '2.5rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                 <h3 style={{fontSize: '1.25rem', fontWeight: 900}}>Legal Entities Portfolio</h3>
                                 <button style={{padding: '0.75rem 1.5rem', background: '#020617', color: 'white', borderRadius: '8px', border: 'none', fontWeight: 800, fontSize: '0.8rem', cursor: 'pointer'}}>+ Add New Entity</button>
                             </div>
                             <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
                                 <thead style={{background: '#f8fafc'}}>
                                     <tr>
                                         <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>ENTITY_CODE / NAME</th>
                                         <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>ENTITY_TYPE</th>
                                         <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>JURISDICTION</th>
                                         <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>STATUS</th>
                                         <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>APPROVALS</th>
                                     </tr>
                                 </thead>
                                 <tbody>
                                     {companies.map((c, i) => (
                                         <tr key={i} style={{borderBottom: '1px solid #f8fafc'}}>
                                              <td style={{padding: '2.5rem'}}>
                                                  <div style={{fontWeight: 900, fontSize: '1rem'}}>{c.name}</div>
                                                  <div style={{fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.2rem'}}>{c.code}</div>
                                              </td>
                                              <td style={{padding: '2.5rem', fontWeight: 700}}>{c.type}</td>
                                              <td style={{padding: '2.5rem', fontWeight: 700}}>{c.country}</td>
                                              <td style={{padding: '2.5rem'}}>
                                                  <span style={{padding: '0.4rem 1rem', borderRadius: '100px', fontSize: '0.7rem', fontWeight: 900, background: '#dcfce7', color: '#166534'}}>{c.status.toUpperCase()}</span>
                                              </td>
                                              <td style={{padding: '2.5rem'}}>
                                                  <button className="btn" style={{background: 'none', border: '1px solid #e1e8f0', padding: '0.6rem 1rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 800}}>Config Rules</button>
                                              </td>
                                         </tr>
                                     ))}
                                 </tbody>
                             </table>
                        </div>

                        {/* LEGAL ENTITY DETAIL PREVIEW */}
                        <div style={{marginTop: '3.5rem', background: '#020617', padding: '3.5rem', borderRadius: '32px', border: '1px solid #1e293b', color: 'white'}}>
                             <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem'}}>
                                 <div>
                                     <h4 style={{fontSize: '1.5rem', fontWeight: 900, marginBottom: '0.5rem'}}>BN-IND-01 Compliance Node</h4>
                                     <p style={{color: '#64748b', fontSize: '0.9rem'}}>Registered HQ: 44 SkyTower, Marina Bay, Chennai</p>
                                 </div>
                                 <div style={{textAlign: 'right'}}>
                                     <div style={{fontSize: '0.65rem', fontWeight: 900, color: '#10b981', marginBottom: '0.5rem'}}>GOVT COMPLIANCE</div>
                                     <div style={{fontWeight: 900, fontSize: '1.25rem'}}>✓ VALIDATED</div>
                                 </div>
                             </div>
                             <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem'}}>
                                 <div style={{padding: '1.5rem', background: '#1e293b', borderRadius: '16px'}}>
                                     <div style={{fontSize: '0.6rem', color: '#94a3b8', marginBottom: '0.5rem'}}>TAX_ID</div>
                                     <div style={{fontWeight: 900}}>GST-88902A1-Z1</div>
                                 </div>
                                 <div style={{padding: '1.5rem', background: '#1e293b', borderRadius: '16px'}}>
                                     <div style={{fontSize: '0.6rem', color: '#94a3b8', marginBottom: '0.5rem'}}>CORPORATE_ID</div>
                                     <div style={{fontWeight: 900}}>CIN-00223-LLP</div>
                                 </div>
                                 <div style={{padding: '1.5rem', background: '#1e293b', borderRadius: '16px'}}>
                                     <div style={{fontSize: '0.6rem', color: '#94a3b8', marginBottom: '0.5rem'}}>TRUST_LEVEL</div>
                                     <div style={{fontWeight: 900, color: '#10b981'}}>MASTER Hub</div>
                                 </div>
                             </div>
                        </div>
                    </div>

                </div>

            </main>
        </div>
    );
};

export default CompanySetup;
