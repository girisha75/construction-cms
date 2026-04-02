import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';

const GlobalTax = () => {
    const [baseCurrency, setBaseCurrency] = useState('USD');

    const taxRules = [
        { country: 'India', type: 'GST', name: 'CGST + SGST', rate: '18.00%', from: '2026-01-01', credit: 'YES' },
        { country: 'India', type: 'TDS', name: 'SEC 194C (Contract)', rate: '2.00%', from: '2026-01-01', credit: 'NO' },
        { country: 'USA', type: 'VAT', name: 'Sales Tax (TX)', rate: '8.25%', from: '2025-06-15', credit: 'N/A' }
    ];

    return (
        <div style={{display: 'flex', minHeight: '100vh', background: '#f8fafc'}}>
            <Sidebar />
            <main style={{flex: 1, padding: '4rem'}}>
                <header style={{marginBottom: '4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
                    <div>
                        <div style={{color: '#ed1c24', fontWeight: 800, fontSize: '0.8rem', letterSpacing: '0.15em', marginBottom: '1rem'}}>SYSTEM MASTER CONFIGURATION</div>
                        <h1 style={{fontSize: '2.5rem', fontWeight: 800}}>Country, Currency & Tax Rules</h1>
                        <p style={{color: '#64748b', fontSize: '1.1rem', marginTop: '0.5rem'}}>Global regulatory enforcement and multi-currency structural governance.</p>
                    </div>
                </header>

                <div style={{display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '4rem', marginBottom: '4rem'}}>
                    
                    {/* COUNTRY & CURRENCY MASTER */}
                    <div style={{background: 'white', borderRadius: '32px', border: '1px solid #e1e8f0', overflow: 'hidden', boxShadow: 'var(--shadow-sm)'}}>
                         <div style={{padding: '2.5rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                             <h3 style={{fontSize: '1.25rem', fontWeight: 900}}>Operational Jurisdictions</h3>
                             <button style={{padding: '0.75rem 1.5rem', background: '#ed1c24', color: 'white', borderRadius: '8px', border: 'none', fontWeight: 800, fontSize: '0.8rem', cursor: 'pointer'}}>Update Exchange Rates</button>
                         </div>
                         <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
                             <thead style={{background: '#f8fafc'}}>
                                 <tr>
                                     <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>COUNTRY_CODE / NAME</th>
                                     <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>BASE_CURRENCY</th>
                                     <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>FISCAL_CYCLE</th>
                                     <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>STATUS</th>
                                 </tr>
                             </thead>
                             <tbody>
                                 <tr style={{borderBottom: '1px solid #f8fafc'}}>
                                      <td style={{padding: '2.5rem'}}>
                                          <div style={{fontWeight: 900, fontSize: '1.1rem'}}>India</div>
                                          <div style={{fontSize: '0.75rem', color: '#94a3b8'}}>IND-91</div>
                                      </td>
                                      <td style={{padding: '2.5rem', fontWeight: 800}}>INR (₹)</td>
                                      <td style={{padding: '2.5rem', fontWeight: 700}}>APR - MAR</td>
                                      <td style={{padding: '2.5rem'}}>
                                          <span style={{padding: '0.4rem 1rem', borderRadius: '100px', fontSize: '0.7rem', fontWeight: 900, background: '#dcfce7', color: '#166534'}}>ACTIVE-SITE</span>
                                      </td>
                                 </tr>
                                 <tr style={{borderBottom: '1px solid #f8fafc'}}>
                                      <td style={{padding: '2.5rem'}}>
                                          <div style={{fontWeight: 900, fontSize: '1.1rem'}}>USA</div>
                                          <div style={{fontSize: '0.75rem', color: '#94a3b8'}}>USA-01</div>
                                      </td>
                                      <td style={{padding: '2.5rem', fontWeight: 800}}>USD ($)</td>
                                      <td style={{padding: '2.5rem', fontWeight: 700}}>JAN - DEC</td>
                                      <td style={{padding: '2.5rem'}}>
                                          <span style={{padding: '0.4rem 1rem', borderRadius: '100px', fontSize: '0.7rem', fontWeight: 900, background: '#dcfce7', color: '#166534'}}>ACTIVE-SITE</span>
                                      </td>
                                 </tr>
                             </tbody>
                         </table>
                    </div>

                    <div style={{display: 'flex', flexDirection: 'column', gap: '3rem'}}>
                         {/* EXCHANGE RATE HUD */}
                         <div style={{background: '#020617', padding: '3rem', borderRadius: '32px', border: '1px solid #1e293b', color: 'white'}}>
                             <div style={{fontSize: '0.7rem', fontWeight: 900, color: '#ed1c24', marginBottom: '1.5rem', letterSpacing: '0.15em'}}>EXCHANGE RATE TELEMETRY (RBI/ECB)</div>
                             <div style={{fontSize: '2.5rem', fontWeight: 900, marginBottom: '0.5rem'}}>1 USD = 83.42 <span style={{fontSize: '1rem', color: '#64748b'}}>INR</span></div>
                             <p style={{fontSize: '0.85rem', color: '#64748b'}}>Last Updated: 2 mins ago • Frequency: Daily</p>
                             <div style={{height: '60px', borderTop: '1px dashed #334155', marginTop: '2.5rem', paddingTop: '2.5rem', display: 'flex', justifyContent: 'space-between'}}>
                                 <div><span style={{fontSize: '0.65rem', color: '#94a3b8'}}>EUR/$:</span> <span style={{fontWeight: 800}}>0.92</span></div>
                                 <div><span style={{fontSize: '0.65rem', color: '#94a3b8'}}>GBP/$:</span> <span style={{fontWeight: 800}}>0.79</span></div>
                                 <div><span style={{fontSize: '0.65rem', color: '#94a3b8'}}>AED/$:</span> <span style={{fontWeight: 800}}>3.67</span></div>
                             </div>
                         </div>

                         {/* TAX APPLICATION RULES SUMMARY */}
                         <div style={{background: '#fef2f2', padding: '3rem', borderRadius: '32px', border: '1px solid #fee2e2'}}>
                             <h4 style={{fontSize: '1.25rem', fontWeight: 900, marginBottom: '2rem', color: '#b91c1c'}}>Tax Inheritance Rules</h4>
                             <ul style={{listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.95rem', fontWeight: 700, color: '#7f1d1d'}}>
                                 <li>✓ Automatic TDS Deduction on Contracts</li>
                                 <li>✓ ITC Validation for Material Procurement</li>
                                 <li>✓ Rounding: To Nearest Unit</li>
                                 <li>✓ Threshold: 2L Currency Units</li>
                             </ul>
                             <button style={{width: '100%', marginTop: '3rem', padding: '1.25rem', borderRadius: '12px', background: '#ed1c24', color: 'white', border: 'none', fontWeight: 900, fontSize: '0.85rem', cursor: 'pointer'}}>EDIT TAX APPLICATION SLABS</button>
                         </div>
                    </div>

                </div>

                {/* TAX STRUCTURE MASTER GRID */}
                <div style={{background: 'white', borderRadius: '32px', border: '1px solid #e1e8f0', overflow: 'hidden', boxShadow: 'var(--shadow-sm)'}}>
                    <div style={{padding: '2.5rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                         <h3 style={{fontSize: '1.25rem', fontWeight: 900}}>Tax Structure Master Ledger</h3>
                    </div>
                    <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
                        <thead style={{background: '#f8fafc', borderBottom: '1px solid #f1f5f9'}}>
                            <tr>
                                <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>TAX_TYPE / NAME</th>
                                <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>JURISDICTION</th>
                                <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>TAX_RATE</th>
                                <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>EFFECTIVE_FROM</th>
                                <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>INPUT_ITC</th>
                                <th style={{padding: '1.5rem 2.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 800}}>APPROVALS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {taxRules.map((t, i) => (
                                <tr key={i} style={{borderBottom: '1px solid #f8fafc'}}>
                                    <td style={{padding: '2.5rem'}}>
                                        <div style={{fontWeight: 900, fontSize: '1rem'}}>{t.name}</div>
                                        <div style={{fontSize: '0.7rem', fontWeight: 900, color: '#ed1c24', marginTop: '0.2rem'}}>{t.type}</div>
                                    </td>
                                    <td style={{padding: '2.5rem', fontWeight: 700}}>{t.country}</td>
                                    <td style={{padding: '2.5rem', fontWeight: 800, fontSize: '1.1rem'}}>{t.rate}</td>
                                    <td style={{padding: '2.5rem', fontSize: '0.85rem', color: '#64748b'}}>{t.from}</td>
                                    <td style={{padding: '2.5rem'}}>
                                         <span style={{fontSize: '0.75rem', fontWeight: 900, color: t.credit === 'YES' ? '#10b981' : '#94a3b8'}}>{t.credit}</span>
                                    </td>
                                    <td style={{padding: '2.5rem'}}>
                                         <span style={{fontSize: '0.7rem', background: '#f1f5f9', padding: '0.4rem 0.8rem', borderRadius: '4px', fontWeight: 800, color: '#475569'}}>✓ OWNER AUTHORIZED</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </main>
        </div>
    );
};

export default GlobalTax;
