import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { API_BASE_URL } from '../services/api';
import { 
    Sparkles, HardHat, Box, PaintRoller, 
    Monitor, Zap, MessageSquare, 
    Share2, History, Wand2, Download, 
    RefreshCcw, Eye, Map, Layers, Cpu,
    Ruler
} from 'lucide-react';

const AiDesign = () => {
    const [prompt, setPrompt] = useState('');
    const [stage, setStage] = useState('ideation'); // ideation, generating, results
    const [progress, setProgress] = useState(0);
    const [viewMode, setViewMode] = useState('3d_render'); // 3d_render or blueprint
    const [generatedImageUrl, setGeneratedImageUrl] = useState('');
    const [isImageLoaded, setIsImageLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);
    const [connectivityHint, setConnectivityHint] = useState('');

    const apiBase = API_BASE_URL.replace(/\/$/, '');
    const aiEndpoint = `${apiBase}/ai/generate`;

    const diagnoseConnectivity = async () => {
        try {
            const res = await fetch(`${apiBase}/`, { method: 'GET' });
            if (!res.ok) {
                setConnectivityHint(`Backend reachable but unhealthy (HTTP ${res.status}).`);
                return;
            }
            setConnectivityHint('Backend is reachable. The AI image provider may be blocked or offline.');
        } catch {
            setConnectivityHint('Cannot reach backend. Verify the backend is running and the API base URL is correct.');
        }
    };

    const handleGenerate = () => {
        if (!prompt) return;
        setStage('generating');
        setProgress(0);
        setIsImageLoaded(false);
        setImageError(false);
        setConnectivityHint('');
        
        // Connecting to the secure Python backend proxy which actually fetches the AI image,
        // thereby completely bypassing browser tracking protections or cached Flickr databases
        const aiUrl = `${aiEndpoint}?prompt=${encodeURIComponent(prompt)}`;
        setGeneratedImageUrl(aiUrl);

        // Mock 3D rendering sequence
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setStage('results');
                    return 100;
                }
                return prev + Math.floor(Math.random() * 20);
            });
        }, 400);
    };

    const getGenerationText = () => {
        if (progress < 25) return "Setting structural boundaries & floor plans...";
        if (progress < 50) return "Validating fleet parking spacing constraints...";
        if (progress < 75) return "Applying V2 Architectural 3D meshes...";
        if (progress < 95) return "Rendering lighting, shadows, and textures...";
        return "Finalizing High-Definition Render...";
    };

    const suggestions = [
        "V2 Model House with 2.5 Fleet Parking Space",
        "Commercial Warehouse with loading docks",
        "High-Rise residential building structural core"
    ];

    return (
        <div style={{display: 'flex', minHeight: '100vh', background: '#020617', color: 'white'}}>
            <Sidebar dark />

            <main style={{flex: 1, padding: '3rem', display: 'flex', flexDirection: 'column', gap: '2rem'}}>
                
                {/* HEADER */}
                <header style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <div>
                        <div style={{color: '#ed1c24', fontWeight: 900, fontSize: '0.75rem', letterSpacing: '0.2rem', marginBottom: '0.5rem', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                            <Sparkles size={14} /> BuildNova Gen-AI
                        </div>
                        <h1 style={{fontSize: '2.5rem', fontWeight: 900, color: '#f8fafc', letterSpacing: '-0.02em'}}>Construction AI Design Engine</h1>
                        <p style={{color: '#94a3b8', fontSize: '1rem', marginTop: '0.5rem'}}>Type your architectural vision — our AI generates flawless structural renders instantly.</p>
                    </div>
                    
                    {stage === 'results' && (
                        <div style={{display: 'flex', gap: '1rem'}}>
                            <button onClick={() => setStage('ideation')} style={{padding: '0.75rem 1.5rem', background: 'transparent', color: '#94a3b8', border: '1px solid #1e293b', borderRadius: '12px', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                                <RefreshCcw size={16} /> New Concept
                            </button>
                            <button style={{padding: '0.75rem 1.5rem', background: '#ed1c24', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 0 20px rgba(237, 28, 36, 0.4)'}}>
                                <Download size={16} /> Export CAD / Blueprint
                            </button>
                        </div>
                    )}
                </header>

                {/* IDEATION STAGE */}
                {stage === 'ideation' && (
                    <div style={{display: 'flex', flexDirection: 'column', gap: '3rem'}} className="fade-in">
                        {/* PROMPT ENGINE */}
                        <div style={{background: '#0f172a', padding: '3rem', borderRadius: '32px', border: '1px solid #1e293b', position: 'relative', overflow: 'hidden'}}>
                            <div style={{position: 'absolute', top: '-20%', right: '-5%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(237,28,36,0.1) 0%, rgba(15,23,42,0) 70%)', borderRadius: '50%'}}></div>
                            
                            <h2 style={{fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                                <Wand2 size={24} color="#ed1c24" /> Define Structural Parameters
                            </h2>
                            
                            <textarea 
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="E.g., 'A modern V2 model house, featuring a large dedicated 2.5 fleet car parking space in the front, with beautiful glass windows...'"
                                style={{width: '100%', height: '170px', padding: '1.5rem', background: '#020617', border: '1px solid #1e293b', borderRadius: '20px', color: '#f8fafc', fontSize: '1.2rem', fontWeight: 600, outline: 'none', resize: 'none', lineHeight: '1.6', marginBottom: '1.5rem'}}
                            />
                            
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <div style={{display: 'flex', gap: '0.75rem', flexWrap: 'wrap'}}>
                                    {suggestions.map((suggestion, i) => (
                                        <button key={i} onClick={() => setPrompt(`Build a ${suggestion}. Enhance with realistic textures, soft daylight shadows, and modern architectural aesthetics.`)} style={{padding: '0.7rem 1.2rem', background: '#1e293b', border: '1px solid #334155', color: '#cbd5e1', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s'}}>
                                            + {suggestion}
                                        </button>
                                    ))}
                                </div>
                                <button onClick={handleGenerate} disabled={!prompt} style={{minWidth: '220px', padding: '1.2rem 2.5rem', background: prompt ? '#ed1c24' : '#1e293b', color: prompt ? 'white' : '#64748b', border: 'none', borderRadius: '16px', fontWeight: 900, fontSize: '1rem', cursor: prompt ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', transition: 'all 0.3s', boxShadow: prompt ? '0 10px 25px -5px rgba(237, 28, 36, 0.4)' : 'none'}}>
                                    <Box size={20} /> Generate 3D Render
                                </button>
                            </div>
                        </div>

                        {/* VALUE PROPOSITION GRID */}
                        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem'}}>
                            {[
                                {icon: <Ruler size={24} color="#f59e0b"/>, title: 'Spatial Intelligence', desc: 'AI perfectly calculates exact spaces for vehicles like 2.5 fleet parks.'},
                                {icon: <Layers size={24} color="#10b981"/>, title: 'Concept to Blueprint', desc: 'Converts abstract descriptions straight into usable architectural plans.'},
                                {icon: <Monitor size={24} color="#ec4899"/>, title: 'High-Fidelity Renders', desc: 'Outputs photorealistic 3D models with true-to-life physical lighting.'},
                                {icon: <HardHat size={24} color="#8b5cf6"/>, title: 'Engineer Ready', desc: 'Share instant visuals with structural engineers for immediate approval.'}
                            ].map((feature, i) => (
                                <div key={i} style={{background: '#0f172a', padding: '2rem', borderRadius: '24px', border: '1px solid #1e293b'}}>
                                    <div style={{width: '60px', height: '60px', background: '#020617', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', border: '1px solid #1e293b'}}>
                                        {feature.icon}
                                    </div>
                                    <h3 style={{fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.75rem', color: '#f8fafc'}}>{feature.title}</h3>
                                    <p style={{color: '#64748b', fontSize: '0.85rem', lineHeight: '1.6'}}>{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* GENERATING STAGE */}
                {stage === 'generating' && (
                    <div style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#0f172a', borderRadius: '32px', border: '1px dashed #1e293b'}} className="fade-in">
                        <div style={{position: 'relative', width: '250px', height: '250px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem'}}>
                            <div style={{position: 'absolute', inset: 0, border: '6px solid #1e293b', borderRadius: '50%'}}></div>
                            <div style={{position: 'absolute', inset: 0, border: '6px solid transparent', borderTopColor: '#ed1c24', borderRadius: '50%', animation: 'spin 1s linear infinite'}}></div>
                            <Box size={72} color="#ed1c24" />
                        </div>
                        <h2 style={{fontSize: '2.5rem', fontWeight: 900, marginBottom: '1rem', color: '#f8fafc'}}>Generating 3D Construction...</h2>
                        <div style={{color: '#ed1c24', fontWeight: 800, fontSize: '1.5rem', marginBottom: '2.5rem'}}>{progress}% Engine Load</div>
                        
                        <div style={{width: '500px', background: '#020617', padding: '1.25rem', borderRadius: '16px', border: '1px solid #1e293b'}}>
                            <div style={{display: 'flex', alignItems: 'center', gap: '1rem', color: '#94a3b8', fontSize: '0.9rem', fontWeight: 700}}>
                                <div style={{width: '10px', height: '10px', background: '#ed1c24', borderRadius: '50%', animation: 'pulse 1.5s infinite'}}></div>
                                {getGenerationText()}
                            </div>
                        </div>
                    </div>
                )}

                {/* RESULTS STAGE */}
                {stage === 'results' && (
                    <div style={{display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 400px', gap: '2rem', height: '100%'}} className="fade-in">
                        
                        {/* LEFT PANE: 3D RENDER VISUALIZER */}
                        <div style={{background: '#0f172a', borderRadius: '32px', border: '1px solid #1e293b', display: 'flex', flexDirection: 'column', overflow: 'hidden'}}>
                            <div style={{padding: '1.5rem 2rem', borderBottom: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#020617'}}>
                                <div style={{display: 'flex', gap: '0.5rem'}}>
                                    <button onClick={() => setViewMode('3d_render')} style={{padding: '0.5rem 1.5rem', background: viewMode === '3d_render' ? '#1e293b' : 'transparent', color: viewMode === '3d_render' ? 'white' : '#64748b', border: '1px solid', borderColor: viewMode === '3d_render' ? '#334155' : 'transparent', borderRadius: '8px', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s'}}>
                                        <Eye size={16} /> 3D Render
                                    </button>
                                    <button onClick={() => setViewMode('blueprint')} style={{padding: '0.5rem 1.5rem', background: viewMode === 'blueprint' ? '#1e293b' : 'transparent', color: viewMode === 'blueprint' ? '#3b82f6' : '#64748b', border: '1px solid', borderColor: viewMode === 'blueprint' ? '#334155' : 'transparent', borderRadius: '8px', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s'}}>
                                        <Map size={16} /> Blueprint Overlay
                                    </button>
                                </div>
                                <div style={{display: 'flex', gap: '1rem'}}>
                                    <div style={{padding: '0.4rem 0.8rem', background: '#064e3b', color: '#34d399', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 900}}>AUTO-SCALED: EXACT MATCH</div>
                                </div>
                            </div>

                            <div style={{flex: 1, background: '#020617', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '2rem'}}>
                                {viewMode === '3d_render' ? (
                                    /* ACTUAL GENERATED AI IMAGE */
                                    <div style={{width: '100%', height: '100%', borderRadius: '24px', overflow: 'hidden', border: '1px solid #1e293b', position: 'relative', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'}} className="fade-in">
                                        
                                        {/* Dynamic real-time generated image */}
                                        {generatedImageUrl && (
                                            <>
                                                {!isImageLoaded && !imageError && (
                                                    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#020617', flexDirection: 'column', gap: '1.5rem'}}>
                                                        <div style={{width: '60px', height: '60px', borderRadius: '50%', border: '4px solid #1e293b', borderTopColor: '#ed1c24', animation: 'spin 1s linear infinite'}}></div>
                                                        <div style={{color: '#94a3b8', fontSize: '0.9rem', fontWeight: 800, textAlign: 'center'}}>Cloud AI is generating the structural pixels...<br/>(This can take up to 30 seconds to compile your unique prompt)</div>
                                                    </div>
                                                )}
                                                
                                                {imageError ? (
                                                    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#020617', flexDirection: 'column', gap: '1rem'}}>
                                                        <div style={{color: '#ed1c24', fontSize: '1.1rem', fontWeight: 900}}>Backend Disconnected</div>
                                                        <div style={{color: '#94a3b8', fontSize: '0.85rem', textAlign: 'center', maxWidth: '350px'}}>
                                                            Image load failed from <span style={{fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace'}}>{aiEndpoint}</span>.
                                                        </div>
                                                        {connectivityHint && (
                                                            <div style={{color: '#cbd5e1', fontSize: '0.8rem', textAlign: 'center', maxWidth: '380px'}}>
                                                                {connectivityHint}
                                                            </div>
                                                        )}
                                                        <div style={{display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center'}}>
                                                            <button onClick={diagnoseConnectivity} style={{padding: '0.6rem 1rem', background: 'transparent', color: '#cbd5e1', border: '1px solid #334155', borderRadius: '12px', fontWeight: 800, cursor: 'pointer'}}>Test Backend</button>
                                                            {generatedImageUrl && (
                                                                <a href={generatedImageUrl} target="_blank" rel="noreferrer" style={{padding: '0.6rem 1rem', background: '#1e293b', color: 'white', border: '1px solid #334155', borderRadius: '12px', fontWeight: 800, textDecoration: 'none'}}>Open Image URL</a>
                                                            )}
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <img 
                                                        src={generatedImageUrl} 
                                                        alt="Generated UI" 
                                                        style={{width: '100%', height: '100%', objectFit: 'cover', opacity: isImageLoaded ? 1 : 0, transition: 'opacity 0.6s ease-in'}} 
                                                        onLoad={() => setIsImageLoaded(true)}
                                                        onError={() => {
                                                            setImageError(true);
                                                            diagnoseConnectivity();
                                                        }}
                                                    />
                                                )}
                                            </>
                                        )}
                                        
                                        {/* Overlay identifying features */}
                                        <div style={{position: 'absolute', bottom: '2rem', left: '2rem', background: 'rgba(2,6,23,0.85)', backdropFilter: 'blur(10px)', padding: '1.25rem', borderRadius: '16px', border: '1px solid #334155', maxWidth: '350px'}}>
                                            <div style={{color: '#ed1c24', fontWeight: 900, fontSize: '0.75rem', marginBottom: '0.25rem'}}>AI HIGHLIGHTS DETECTED</div>
                                            <ul style={{margin: 0, paddingLeft: '1.25rem', color: '#f8fafc', fontSize: '0.85rem', lineHeight: 1.6}}>
                                                <li>Confirmed <span style={{color: '#10b981', fontWeight: 800}}>2.5 Fleet Space</span> allocated.</li>
                                                <li>Structural integrity mapped to <span style={{color: '#3b82f6', fontWeight: 800}}>V2 Model Parameters</span>.</li>
                                                <li>Daylight exposure optimized for facade glass.</li>
                                            </ul>
                                        </div>
                                    </div>
                                ) : (
                                    /* MOCK BLUEPRINT CSS */
                                    <div style={{width: '100%', height: '100%', borderRadius: '24px', border: '1px solid #3b82f6', background: '#E2F1FF', position: 'relative', overflow: 'hidden'}} className="fade-in">
                                        <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(#bfdbfe 1px, transparent 1px), linear-gradient(90deg, #bfdbfe 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.5}}></div>
                                        <div style={{position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', border: '4px solid #1d4ed8', width: '60%', height: '40%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                            <div style={{fontSize: '1.5rem', color: '#1d4ed8', fontWeight: 900}}>V2 Floor Boundary Outline</div>
                                        </div>
                                        {/* Parking Area */}
                                        <div style={{position: 'absolute', bottom: '15%', left: '50%', transform: 'translateX(-50%)', border: '4px dashed #ed1c24', width: '50%', height: '30%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(237,28,36,0.1)'}}>
                                            <div style={{fontSize: '1rem', color: '#ed1c24', fontWeight: 900}}>[ 2.5 Fleet Car Parking Space ]</div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* RIGHT PANE: EXPORT AND ADJUSTMENTS */}
                        <div style={{display: 'flex', flexDirection: 'column', gap: '2rem'}}>
                            
                            {/* MATERIAL ENGINE */}
                            <div style={{background: '#0f172a', padding: '2rem', borderRadius: '32px', border: '1px solid #1e293b'}}>
                                <h3 style={{fontSize: '1.25rem', fontWeight: 900, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                                    <PaintRoller size={20} color="#ed1c24"/> Material Core
                                </h3>
                                
                                <div style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                                    <div>
                                        <div style={{fontSize: '0.85rem', fontWeight: 800, color: '#94a3b8', marginBottom: '0.75rem'}}>Facade Finish</div>
                                        <div style={{display: 'flex', gap: '0.5rem'}}>
                                            {['Sleek Concrete', 'Textured Wood', 'Modern Glass', 'Black Steel'].map((mat, i) => (
                                                <button key={i} style={{padding: '0.5rem 1rem', background: i === 0 ? '#1e293b' : 'transparent', color: i === 0 ? 'white' : '#64748b', border: i === 0 ? '1px solid white' : '1px solid #334155', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer'}}>{mat}</button>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <div style={{fontSize: '0.85rem', fontWeight: 800, color: '#94a3b8', marginBottom: '0.75rem'}}>Time of Day Rendering</div>
                                        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem'}}>
                                            <button style={{padding: '0.5rem', background: '#ed1c24', border: 'none', borderRadius: '12px', color: 'white', fontWeight: 700}}>Daylight</button>
                                            <button style={{padding: '0.5rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '12px', color: '#94a3b8', fontWeight: 700}}>Sunset</button>
                                            <button style={{padding: '0.5rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '12px', color: '#94a3b8', fontWeight: 700}}>Night Illumination</button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* COST & SPACE ESTIMATE */}
                            <div style={{background: '#0f172a', padding: '2rem', borderRadius: '32px', border: '1px dashed #ed1c24', position: 'relative'}}>
                                <Zap size={80} style={{position: 'absolute', right: '-10px', top: '10px', opacity: 0.1}} color="#ed1c24" />
                                <h3 style={{fontSize: '1rem', fontWeight: 900, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#f8fafc'}}>
                                    <Cpu size={18} /> Computational Estimates
                                </h3>
                                
                                <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                                    <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #1e293b', paddingBottom: '0.75rem'}}>
                                        <span style={{color: '#94a3b8', fontSize: '0.85rem', fontWeight: 800}}>Estimated Construction Cost</span>
                                        <span style={{color: '#10b981', fontSize: '0.9rem', fontWeight: 900}}>$ 420K - 480K</span>
                                    </div>
                                    <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #1e293b', paddingBottom: '0.75rem'}}>
                                        <span style={{color: '#94a3b8', fontSize: '0.85rem', fontWeight: 800}}>Total Floor Area</span>
                                        <span style={{color: 'white', fontSize: '0.9rem', fontWeight: 900}}>3,250 Sq Ft</span>
                                    </div>
                                    <div style={{display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem'}}>
                                        <span style={{color: '#94a3b8', fontSize: '0.85rem', fontWeight: 800}}>2.5 Fleet Parking Area</span>
                                        <span style={{color: '#3b82f6', fontSize: '0.9rem', fontWeight: 900}}>Detected</span>
                                    </div>
                                </div>
                            </div>

                            <button style={{width: '100%', padding: '1.25rem', background: '#ed1c24', color: 'white', border: 'none', borderRadius: '16px', fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem'}} className="hover-lift">
                                <MessageSquare size={18} /> Send to Engineering Team
                            </button>
                        </div>
                    </div>
                )}
            </main>

            <style>{`
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .fade-in {
                    animation: fadeIn 0.5s ease-out forwards;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .hover-lift {
                    transition: all 0.2s;
                }
                .hover-lift:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 15px 30px -10px rgba(237, 28, 36, 0.4);
                }
                textarea::-webkit-scrollbar {
                    width: 8px;
                }
                textarea::-webkit-scrollbar-thumb {
                    background-color: #334155;
                    border-radius: 4px;
                }
            `}</style>
        </div>
    );
};

export default AiDesign;
