import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { engineerService } from '../services/api';
import { 
    Search, Filter, MapPin, Briefcase, Star, 
    MoreHorizontal, Heart, Mail, Share2, 
    CheckCircle, Clock, Zap, BarChart, X,
    Users, Download, Plus, ChevronRight,
    Code, Database, Terminal, Cpu, Layout,
    MessageSquare, Calendar, ExternalLink, Phone
} from 'lucide-react';

const Engineers = () => {
    const [view, setView] = useState('list'); // 'list' or 'comparison'
    const [searchLocation, setSearchLocation] = useState('');
    const [engineers, setEngineers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newTalent, setNewTalent] = useState({
        Full_Name: '', Role: '', Location: '', Experience_Years: '', Skills: '', Salary_Range: '', Email: '', Phone_Number: ''
    });

    const fetchEngineers = async (loc = '') => {
        setLoading(true);
        try {
            const response = await engineerService.getAll(loc || undefined);
            const data = response.data;
            if (Array.isArray(data)) {
                setEngineers(data);
            } else {
                console.error("API returned non-array data:", data);
                setEngineers([]);
            }
        } catch (error) {
            console.error('Failed to fetch structural engineers:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEngineers();
    }, []);

    const handleSearch = () => {
        fetchEngineers(searchLocation);
    };

    const handleAddSubmit = async (e) => {
        e.preventDefault();
        try {
            await engineerService.create(newTalent);
                setShowAddModal(false);
                setNewTalent({ Full_Name: '', Role: '', Location: '', Experience_Years: '', Skills: '', Salary_Range: '', Email: '', Phone_Number: '' });
                fetchEngineers();
        } catch (error) {
            console.error('Error adding talent:', error);
        }
    };

    const SkillTag = ({ skill }) => (
        <span style={{padding: '0.4rem 0.8rem', background: '#f1f5f9', color: '#475569', borderRadius: '8px', fontSize: '0.7rem', fontWeight: 800}}>{skill}</span>
    );

    const AvailabilityBadge = ({ status }) => {
        const safeStatus = status || 'Available';
        const colors = {
            'Available': { bg: '#f0fdf4', color: '#10b981', pulse: true },
            'Busy': { bg: '#fffbeb', color: '#f59e0b', pulse: false },
            'Unavailable': { bg: '#fef2f2', color: '#ef4444', pulse: false }
        };
        const s = colors[safeStatus] || colors['Available'];
        return (
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', background: s.bg, color: s.color, padding: '0.4rem 0.8rem', borderRadius: '99px', fontSize: '0.7rem', fontWeight: 900}}>
                <div style={{width: '6px', height: '6px', background: s.color, borderRadius: '50%', animation: s.pulse ? 'pulse-green 1.5s infinite' : 'none'}}></div>
                {safeStatus.toUpperCase()}
            </div>
        );
    };

    return (
        <div style={{display: 'flex', minHeight: '100vh', background: '#f8fafc'}}>
            <Sidebar />

            {/* ADD TALENT MODAL */}
            {showAddModal && (
                <div style={{position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(2,6,23,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(10px)'}}>
                    <div style={{background: 'white', padding: '3rem', borderRadius: '32px', width: '600px', maxWidth: '90%', border: '1px solid #e2e8f0', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', position: 'relative'}} className="fade-in">
                        <button onClick={() => setShowAddModal(false)} style={{position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'transparent', border: 'none', cursor: 'pointer', color: '#94a3b8'}}><X size={24}/></button>
                        <h2 style={{fontSize: '1.75rem', fontWeight: 900, color: '#0f172a', marginBottom: '0.5rem'}}>Onboard Real Talent</h2>
                        <p style={{color: '#64748b', fontSize: '0.9rem', marginBottom: '2rem'}}>Directly add verified structural engineers to your operational roster.</p>

                        <form onSubmit={handleAddSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                            <div style={{display: 'flex', gap: '1rem'}}>
                                <input required placeholder="Full Name" value={newTalent.Full_Name} onChange={(e) => setNewTalent({...newTalent, Full_Name: e.target.value})} style={{flex: 1, padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', outline: 'none', fontWeight: 700}}/>
                                <input required placeholder="Role (e.g., BIM Arch)" value={newTalent.Role} onChange={(e) => setNewTalent({...newTalent, Role: e.target.value})} style={{flex: 1, padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', outline: 'none', fontWeight: 700}}/>
                            </div>
                            <div style={{display: 'flex', gap: '1rem'}}>
                                <input required placeholder="Location" value={newTalent.Location} onChange={(e) => setNewTalent({...newTalent, Location: e.target.value})} style={{flex: 1, padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', outline: 'none', fontWeight: 700}}/>
                                <input required placeholder="Exp (e.g., 5 Yrs)" value={newTalent.Experience_Years} onChange={(e) => setNewTalent({...newTalent, Experience_Years: e.target.value})} style={{flex: 1, padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', outline: 'none', fontWeight: 700}}/>
                            </div>
                            <input required placeholder="Skills (comma separated)" value={newTalent.Skills} onChange={(e) => setNewTalent({...newTalent, Skills: e.target.value})} style={{width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', outline: 'none', fontWeight: 700}}/>
                            <div style={{display: 'flex', gap: '1rem'}}>
                                <input required placeholder="Email Address" type="email" value={newTalent.Email} onChange={(e) => setNewTalent({...newTalent, Email: e.target.value})} style={{flex: 1, padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', outline: 'none', fontWeight: 700}}/>
                                <input required placeholder="Phone Number" value={newTalent.Phone_Number} onChange={(e) => setNewTalent({...newTalent, Phone_Number: e.target.value})} style={{flex: 1, padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', outline: 'none', fontWeight: 700}}/>
                            </div>
                            <input required placeholder="Budget Range (e.g. ₹20L)" value={newTalent.Salary_Range} onChange={(e) => setNewTalent({...newTalent, Salary_Range: e.target.value})} style={{width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', outline: 'none', fontWeight: 700}}/>

                            <button type="submit" style={{width: '100%', padding: '1rem', background: '#ed1c24', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 900, cursor: 'pointer', marginTop: '1rem'}} className="hover-lift">Add Talent Core</button>
                        </form>
                    </div>
                </div>
            )}

            <main style={{flex: 1, padding: '3rem', display: 'flex', flexDirection: 'column', gap: '2.5rem'}}>
                
                {/* 1️ SMART SEARCH HEADER */}
                <header style={{background: 'white', padding: '3rem', borderRadius: '32px', border: '1px solid #e1e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)'}}>
                    <div style={{marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
                        <div>
                            <div style={{color: '#ed1c24', fontWeight: 900, fontSize: '0.75rem', letterSpacing: '0.2rem', marginBottom: '0.75rem', textTransform: 'uppercase'}}>Talent Acquisition Engine</div>
                            <h1 style={{fontSize: '2.5rem', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em'}}>Structural Engineer Finder</h1>
                            <p style={{color: '#64748b', fontSize: '1rem', marginTop: '0.5rem'}}>Discover top-tier architectural talent with AI-verified skill match scores.</p>
                        </div>
                        <button onClick={() => setShowAddModal(true)} style={{padding: '0.8rem 1.5rem', background: '#020617', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem'}} className="hover-lift">
                            <Plus size={18} /> Add Real Talent
                        </button>
                    </div>

                    <div style={{display: 'flex', flexWrap: 'wrap', gap: '1.5rem'}}>
                        <div style={{position: 'relative', flex: 2, minWidth: '350px'}}>
                            <MapPin style={{position: 'absolute', left: '1.5rem', top: '50%', transform: 'translateY(-50%)', color: '#ed1c24'}} size={20} />
                            <input type="text" value={searchLocation} onChange={(e) => setSearchLocation(e.target.value)} placeholder="Target Location Hub (e.g. Mumbai, Chennai, Singapore)..." style={{width: '100%', padding: '1.25rem 1.25rem 1.25rem 4rem', borderRadius: '16px', border: '2px solid #f1f5f9', background: 'white', fontSize: '1rem', fontWeight: 700, outline: 'none', color: '#0f172a'}} />
                        </div>
                        <select style={{flex: 1, minWidth: '200px', padding: '1.25rem', borderRadius: '16px', border: '1px solid #f1f5f9', background: '#f8fafc', fontSize: '0.9rem', fontWeight: 700, outline: 'none'}}>
                            <option>Exp: All Ranges</option>
                            <option>0-2 Years (Junior)</option>
                            <option>3-5 Years (Mid)</option>
                            <option>5+ Years (Lead)</option>
                        </select>
                        <button onClick={handleSearch} style={{padding: '1rem 2.5rem', background: '#ed1c24', color: 'white', border: 'none', borderRadius: '16px', fontWeight: 900, fontSize: '0.95rem', cursor: 'pointer', boxShadow: '0 10px 15px -3px rgba(237, 28, 36, 0.2)'}} className="hover-lift">
                            Search Engineers
                        </button>
                    </div>

                    <div style={{marginTop: '2rem', display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem', alignItems: 'center'}}>
                        <div style={{display: 'flex', gap: '1.5rem', alignItems: 'center'}}>
                            <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem', background: '#eff6ff', padding: '0.75rem 1.5rem', borderRadius: '12px', border: '1px solid #bfdbfe', color: '#1e40af', fontSize: '0.85rem', fontWeight: 800}}>
                                <Zap size={16} fill="#1e40af" /> AI AUTO-MATCH: ON
                            </div>
                            <div style={{color: '#94a3b8', fontSize: '0.85rem', fontWeight: 600}}>
                                Trending Skills: <span style={{color: '#ed1c24'}}>BIM Coordination</span>, <span style={{color: '#ed1c24', marginLeft: '0.5rem'}}>Python Automatons</span>
                            </div>
                        </div>

                        {/* AI RESUME PARSING DROPZONE */}
                        <div style={{border: '2px dashed #e2e8f0', padding: '1rem', borderRadius: '16px', textAlign: 'center', background: '#f8fafc', cursor: 'pointer', transition: 'all 0.2s'}} className="hover-lift">
                            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', color: '#64748b', fontSize: '0.75rem', fontWeight: 800}}>
                                <Download size={16} /> AI RESUME PARSE
                            </div>
                            <div style={{fontSize: '0.65rem', color: '#94a3b8', marginTop: '0.25rem'}}>Drag PDF to auto-fill search</div>
                        </div>
                    </div>
                </header>

                <div style={{display: 'grid', gridTemplateColumns: '320px 1fr', gap: '3rem', alignItems: 'start'}}>
                    
                    {/* 2️ FILTER SIDEBAR */}
                    <aside style={{background: 'white', padding: '2.5rem', borderRadius: '32px', border: '1px solid #e1e8f0', display: 'flex', flexDirection: 'column', gap: '2.5rem', position: 'sticky', top: '2rem'}}>
                        <div>
                            <h3 style={{fontSize: '0.9rem', fontWeight: 900, color: '#0f172a', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                                <Filter size={18} /> Advanced Nodes
                            </h3>
                            <div style={{display: 'flex', flexDirection: 'column', gap: '1.25rem'}}>
                                {[
                                    { label: 'Frontend Architecture', count: 12 },
                                    { label: 'Structural Analysis', count: 45 },
                                    { label: 'AI Design Core', count: 8 },
                                    { label: 'BIM Management', count: 22 }
                                ].map((item, i) => (
                                    <label key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer'}}>
                                        <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', fontWeight: 700, color: '#475569'}}>
                                            <input type="checkbox" style={{width: '18px', height: '18px', accentColor: '#ed1c24'}} />
                                            {item.label}
                                        </div>
                                        <span style={{fontSize: '0.75rem', color: '#94a3b8', fontWeight: 800}}>{item.count}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 style={{fontSize: '0.9rem', fontWeight: 900, color: '#0f172a', marginBottom: '1.5rem'}}>Match Confidence (%)</h3>
                            <input type="range" style={{width: '100%', accentColor: '#ed1c24'}} min="0" max="100" />
                            <div style={{display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.75rem', fontWeight: 800, marginTop: '0.75rem'}}>
                                <span>Min 50%</span>
                                <span style={{color: '#ed1c24'}}>90%+ Precision</span>
                            </div>
                        </div>

                        <div style={{padding: '2rem', background: '#020617', borderRadius: '24px', color: 'white', position: 'relative', overflow: 'hidden'}}>
                            <BarChart size={40} style={{position: 'absolute', right: '-10px', bottom: '-10px', opacity: 0.2, color: '#ed1c24'}} />
                            <div style={{fontSize: '0.7rem', fontWeight: 900, color: '#ed1c24', marginBottom: '1rem'}}>OWNER INSIGHTS</div>
                            <div style={{fontSize: '0.85rem', fontWeight: 700, lineHeight: '1.5'}}>You have 4 shortlisted engineers awaiting structural verification.</div>
                        </div>
                    </aside>

                    {/* 3️ ENGINEER CARDS & MATCHING UI */}
                    <div style={{display: 'flex', flexDirection: 'column', gap: '2rem'}}>
                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem'}}>
                            <h2 style={{fontSize: '1.25rem', fontWeight: 900, color: '#1e293b'}}>Found {engineers.length} Validated Engineers</h2>
                            <div style={{display: 'flex', background: '#f1f5f9', padding: '0.4rem', borderRadius: '12px', gap: '0.25rem'}}>
                                <button onClick={() => setView('list')} style={{padding: '0.5rem 1rem', borderRadius: '8px', border: 'none', background: view === 'list' ? 'white' : 'transparent', color: view === 'list' ? '#ed1c24' : '#64748b', cursor: 'pointer', boxShadow: view === 'list' ? '0 4px 6px -1px rgba(0,0,0,0.05)' : 'none', fontWeight: 800}}>List View</button>
                                <button onClick={() => setView('comparison')} style={{padding: '0.5rem 1rem', borderRadius: '8px', border: 'none', background: view === 'comparison' ? 'white' : 'transparent', color: view === 'comparison' ? '#ed1c24' : '#64748b', cursor: 'pointer', boxShadow: view === 'comparison' ? '0 4px 6px -1px rgba(0,0,0,0.05)' : 'none', fontWeight: 800}}>Compare Hub</button>
                            </div>
                        </div>

                        {loading ? (
                            <div style={{padding: '4rem', textAlign: 'center', color: '#94a3b8', fontWeight: 800}}>Scanning Talent Nodes...</div>
                        ) : view === 'comparison' ? (
                            <div style={{display: 'flex', gap: '2rem', overflowX: 'auto', paddingBottom: '2rem'}}>
                                {engineers.map((e) => (
                                    <div key={e.Engineer_ID} style={{minWidth: '400px', background: 'white', borderRadius: '32px', border: '1px solid #e1e8f0', overflow: 'hidden'}}>
                                        <div style={{height: '10px', background: '#ed1c24'}}></div>
                                        <div style={{padding: '2.5rem', textAlign: 'center'}}>
                                            <img src={e.Profile_Image_URL} style={{width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', marginBottom: '1.5rem', border: '4px solid #f8fafc'}} />
                                            <h3 style={{fontSize: '1.5rem', fontWeight: 900}}>{e.Full_Name}</h3>
                                            <div style={{color: '#ed1c24', fontWeight: 800, fontSize: '0.9rem'}}>{e.Role}</div>
                                        </div>
                                        <div style={{padding: '2rem', background: '#f8fafc', borderTop: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                                           {[
                                               {label: 'EXPERIENCE', val: e.Experience_Years},
                                               {label: 'AVAILABILITY', val: e.Availability_Status},
                                               {label: 'MATCH SCORE', val: `${e.Match_Score}%`, highlight: true},
                                               {label: 'BUDGET', val: e.Salary_Range}
                                           ].map((stat, i) => (
                                               <div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                                   <span style={{fontSize: '0.7rem', fontWeight: 900, color: '#94a3b8'}}>{stat.label}</span>
                                                   <span style={{fontSize: '0.9rem', fontWeight: 800, color: stat.highlight ? '#10b981' : '#1e293b'}}>{stat.val}</span>
                                               </div>
                                           ))}
                                        </div>
                                        <div style={{padding: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem'}}>
                                            {(e.Skills ? e.Skills.split(', ') : []).slice(0, 5).map(s => <SkillTag skill={s} key={s}/>)}
                                        </div>
                                        <div style={{padding: '2rem', borderTop: '1px solid #f1f5f9'}}>
                                            <button style={{width: '100%', padding: '1rem', background: '#0f172a', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 800, cursor: 'pointer'}}>INITIATE INTERVIEW</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100%, 1fr))', gap: '2rem'}}>
                                {engineers.map((e) => (
                                    <div key={e.Engineer_ID} style={{background: 'white', border: '1px solid #e1e8f0', borderRadius: '32px', padding: '2.5rem', display: 'flex', gap: '2.5rem', position: 'relative', transition: 'all 0.3s'}} className="hover-lift">
                                        <div style={{position: 'absolute', top: '2.5rem', right: '2.5rem', display: 'flex', gap: '0.75rem'}}>
                                            <button style={{width: '44px', height: '44px', background: 'white', border: '1px solid #f1f5f9', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', cursor: 'pointer'}}><Heart size={18} /></button>
                                            <button style={{width: '44px', height: '44px', background: 'white', border: '1px solid #f1f5f9', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', cursor: 'pointer'}}><MoreHorizontal size={18} /></button>
                                        </div>

                                        <div style={{position: 'relative'}}>
                                            <img src={e.Profile_Image_URL} alt={e.Full_Name} style={{width: '140px', height: '140px', borderRadius: '24px', objectFit: 'cover'}} />
                                            <div style={{position: 'absolute', bottom: '-15px', left: '50%', transform: 'translateX(-50%)', background: '#020617', color: '#ed1c24', padding: '0.5rem 0.75rem', borderRadius: '12px', border: '2px solid white', fontSize: '0.7rem', fontWeight: 900, whiteSpace: 'nowrap'}}>
                                                {e.Match_Score}% MATCH
                                            </div>
                                        </div>

                                        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: '1.25rem'}}>
                                            <div>
                                                <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem'}}>
                                                    <h3 style={{fontSize: '1.5rem', fontWeight: 900, color: '#0f172a'}}>{e.Full_Name}</h3>
                                                    {e.Is_Verified && <CheckCircle size={18} color="#22c55e" fill="#dcfce7" />}
                                                </div>
                                                <div style={{fontSize: '1rem', fontWeight: 700, color: '#ed1c24'}}>{e.Role}</div>
                                            </div>

                                            <div style={{display: 'flex', gap: '1.5rem', flexWrap: 'wrap'}}>
                                                <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.85rem', fontWeight: 700}}>
                                                    <MapPin size={16} /> {e.Location}
                                                </div>
                                                <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.85rem', fontWeight: 700}}>
                                                    <Briefcase size={16} /> {e.Experience_Years} Exp
                                                </div>
                                                <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#f59e0b', fontSize: '0.85rem', fontWeight: 900}}>
                                                    <Star size={16} fill="#f59e0b" /> {e.Rating}
                                                </div>
                                            </div>

                                            <div style={{display: 'flex', flexWrap: 'wrap', gap: '0.75rem'}}>
                                                {(e.Skills ? e.Skills.split(', ') : []).map((skill, idx) => (
                                                    <SkillTag key={idx} skill={skill} />
                                                ))}
                                            </div>
                                            
                                            {/* CONTACT DETAILS LAYER */}
                                            <div style={{display: 'flex', gap: '2rem', padding: '1rem 0', borderTop: '1px dashed #e2e8f0', borderBottom: '1px dashed #e2e8f0', marginTop: '0.5rem'}}>
                                                <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#1e293b', fontSize: '0.85rem', fontWeight: 800}}>
                                                    <Mail size={16} color="#64748b" /> {e.Email}
                                                </div>
                                                <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#1e293b', fontSize: '0.85rem', fontWeight: 800}}>
                                                    <Phone size={16} color="#64748b" /> {e.Phone_Number || 'N/A'}
                                                </div>
                                                {e.LinkedIn_URL && (
                                                    <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#1e293b', fontSize: '0.85rem', fontWeight: 800}}>
                                                        <ExternalLink size={16} color="#0284c7" /> <a href={`https://${e.LinkedIn_URL}`} target="_blank" rel="noreferrer" style={{color: '#0284c7', textDecoration: 'none'}}>LinkedIn</a>
                                                    </div>
                                                )}
                                            </div>

                                            <div style={{marginTop: '0.5rem', padding: '1.5rem', background: '#f8fafc', borderRadius: '20px', border: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                                <div style={{display: 'flex', gap: '2rem'}}>
                                                    <div>
                                                        <div style={{fontSize: '0.65rem', fontWeight: 900, color: '#94a3b8', letterSpacing: '0.05em', marginBottom: '0.25rem'}}>BUDGET_RANGE</div>
                                                        <div style={{fontSize: '1.1rem', fontWeight: 900, color: '#0f172a'}}>{e.Salary_Range}</div>
                                                    </div>
                                                    <div style={{width: '1px', background: '#e2e8f0'}}></div>
                                                    <AvailabilityBadge status={e.Availability_Status} />
                                                </div>
                                                <div style={{display: 'flex', gap: '1rem'}}>
                                                    <button style={{padding: '0.8rem 2rem', background: '#0f172a', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 800, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem'}} className="hover-lift">
                                                        <MessageSquare size={16} /> Instant Connect
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* LOAD MORE / ANALYTICS SMALL */}
                        <div style={{textAlign: 'center', padding: '2rem', borderTop: '1px dashed #e2e8f0', marginTop: '2rem'}}>
                            <button style={{padding: '1rem 3rem', background: 'white', color: '#64748b', border: '1px solid #e1e8f0', borderRadius: '16px', fontWeight: 800, cursor: 'pointer'}} className="hover-lift">
                                Index More Engineers...
                            </button>
                        </div>
                    </div>
                </div>

            </main>
            <style>{`
                @keyframes pulse-green {
                    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
                    70% { transform: scale(1); box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); }
                    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
                }
                .hover-lift:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1);
                    border-color: #ed1c24 !important;
                }
            `}</style>
        </div>
    );
};

export default Engineers;
