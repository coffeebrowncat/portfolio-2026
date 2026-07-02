import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

// --- INTERACTIVE WIDGET: THE STRESS TEST ---
// This lets users physically "spawn" entities to understand what an engine does.
const EngineSimulator = () => {
    const [entities, setEntities] = useState([]);

    const spawnEntity = () => {
        if (entities.length > 50) return; // Cap it so it doesn't break their browser
        const newEntity = {
            id: Date.now() + Math.random(),
            x: Math.random() * 80 + 10, // Random X %
            y: Math.random() * 80 + 10, // Random Y %
            scale: Math.random() * 0.5 + 0.5
        };
        setEntities([...entities, newEntity]);
    };

    const clearEngine = () => setEntities([]);

    return (
        <div className="border border-[#3E2723]/30 bg-[#0B090A] p-6 md:p-8 relative overflow-hidden flex flex-col h-full min-h-[400px]">
            <div className="flex justify-between items-start mb-4 z-10">
                <div>
                    <span className="font-mono text-[#660708] text-[10px] tracking-widest uppercase block mb-1">// Interactive</span>
                    <h4 className="font-serif italic font-bold text-[#F4F1DE] text-xl">Engine Stress Test</h4>
                </div>
                <div className="text-right">
                    <span className="font-mono text-[#F4F1DE]/40 text-[10px] tracking-widest block">ACTIVE ENTITIES</span>
                    <span className="font-mono text-[#F4F1DE] text-2xl">{entities.length}</span>
                </div>
            </div>

            {/* The "Game Board" */}
            <div className="flex-1 border border-white/5 bg-[#111] relative overflow-hidden mb-6 cursor-crosshair rounded-sm" onClick={spawnEntity}>
                {entities.length === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className="font-mono text-white/20 text-xs tracking-widest animate-pulse">CLICK TO SPAWN</span>
                    </div>
                )}
                {entities.map(ent => (
                    <motion.div
                        key={ent.id}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: ent.scale }}
                        className="absolute w-3 h-3 bg-[#660708] rounded-sm shadow-[0_0_10px_#660708]"
                        style={{ left: `${ent.x}%`, top: `${ent.y}%` }}
                    />
                ))}
            </div>

            <div className="flex justify-between items-center z-10">
                <p className="font-sans text-xs text-[#F4F1DE]/50 max-w-[200px]">
                    Every dot represents a player, enemy, or bullet tracked by the game loop.
                </p>
                <button onClick={clearEngine} className="font-mono text-[10px] text-[#660708] hover:text-[#F4F1DE] tracking-widest uppercase transition-colors">
                    [ Clear Memory ]
                </button>
            </div>
        </div>
    );
};

// =====================================================================
// MAIN PAGE
// =====================================================================

const ProjectOverdrive = ({ onBack, onNext }) => {
    useEffect(() => { window.scrollTo(0, 0); }, []);

    return (
        <div className="bg-[#F4F1DE] text-[#0B090A] min-h-screen font-sans selection:bg-[#660708] selection:text-[#F4F1DE] border-x border-[#3E2723]/20 max-w-[1800px] mx-auto relative">
            
            {/* TOP NAVIGATION */}
            <div className="fixed top-0 w-full z-50 px-6 py-4 border-b border-[#3E2723]/20 bg-[#F4F1DE]/90 backdrop-blur-md flex justify-between items-center max-w-[1800px]">
                <button onClick={onBack} className="text-[#0B090A] hover:text-[#660708] font-bold font-mono text-xs tracking-[0.3em] uppercase transition-colors">
                    ← Main Directory
                </button>
                <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-[#5D4037] tracking-widest uppercase">System Native</span>
                    <span className="w-2 h-2 bg-[#660708] rounded-full animate-pulse"></span>
                </div>
            </div>

            {/* FULL BLEED HORIZONTAL HERO */}
            <header className="pt-16">
                <div className="w-full h-[40vh] md:h-[60vh] bg-[#0B090A] relative border-b border-[#3E2723]/20 overflow-hidden">
                    <img src="/g.png" alt="Galaxy Wars Gameplay" className="w-full h-full object-cover opacity-80 mix-blend-screen" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B090A] via-transparent to-transparent"></div>
                    <div className="absolute bottom-6 right-6 bg-[#F4F1DE] text-[#0B090A] font-mono text-[10px] tracking-widest px-3 py-1">
                        FIG 01: SYSTEM INITIALIZATION
                    </div>
                </div>

                {/* MODULAR TITLE DASHBOARD */}
                <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#3E2723]/20">
                    <div className="md:col-span-8 p-8 md:p-16 flex flex-col justify-center border-b md:border-b-0 md:border-r border-[#3E2723]/20">
                        <span className="font-mono text-[#5D4037] text-xs tracking-[0.3em] uppercase block mb-6">CASE_FILE // 001</span>
                        <h1 className="text-5xl md:text-7xl font-serif italic font-black uppercase text-[#0B090A] tracking-tighter leading-none mb-6">
                            Engineered for <br/> raw performance.
                        </h1>
                        <p className="font-sans text-lg text-[#3E2723] leading-relaxed max-w-2xl">
                            Modern games use pre-built engines like Unity. I wanted to see how the machine actually works. This is a custom-built arcade shooter where every laser, ship, and collision is calculated by hand.
                        </p>
                    </div>
                    <div className="md:col-span-4 bg-[#EAE6D5]/20 p-8 flex flex-col justify-center gap-6">
                        <div className="border-b border-[#3E2723]/10 pb-4">
                            <span className="block font-mono text-[#8D6E63] text-[9px] tracking-widest uppercase mb-1">Architecture</span>
                            <span className="font-serif italic font-bold text-2xl text-[#0B090A]">Custom C++ Loop</span>
                        </div>
                        <div className="border-b border-[#3E2723]/10 pb-4">
                            <span className="block font-mono text-[#8D6E63] text-[9px] tracking-widest uppercase mb-1">Graphics Library</span>
                            <span className="font-serif italic font-bold text-2xl text-[#0B090A]">SFML 2.6</span>
                        </div>
                        <div>
                            <span className="block font-mono text-[#8D6E63] text-[9px] tracking-widest uppercase mb-1">Status</span>
                            <span className="font-serif italic font-bold text-2xl text-[#0B090A]">Deployed</span>
                        </div>
                    </div>
                </div>
            </header>

            <main>
                {/* SECTION 1: LAYMAN TRANSLATION & WIDGET */}
                <section className="grid grid-cols-1 md:grid-cols-12 border-b border-[#3E2723]/20 bg-[#F4F1DE]">
                    <div className="md:col-span-6 p-8 md:p-16 flex flex-col justify-center border-b md:border-b-0 md:border-r border-[#3E2723]/20">
                        <span className="font-mono text-[#660708] text-xs tracking-widest mb-4 block">01 // THE ARCHITECTURE</span>
                        <h3 className="text-3xl md:text-4xl font-serif italic font-bold text-[#0B090A] mb-6">The "Everything" System</h3>
                        <p className="font-sans font-light text-[#3E2723] leading-relaxed mb-6">
                            In a game, you have hundreds of objects moving at once. Instead of writing separate rules for bullets, players, and enemies, I built a single "Master Template" (Polymorphism). 
                        </p>
                        <p className="font-sans font-light text-[#3E2723] leading-relaxed">
                            The engine groups every item into one giant list and updates them all simultaneously, 60 times a second. This allows the game to scale massively without crashing the computer.
                        </p>
                    </div>
                    <div className="md:col-span-6 bg-[#EAE6D5]/10 p-8 md:p-16">
                        <EngineSimulator />
                    </div>
                </section>

                {/* SECTION 2: THE CHAOS FRAME */}
                <section className="border-b border-[#3E2723]/20 bg-[#0B090A] p-8 md:p-16 relative overflow-hidden">
                    <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-center">
                        <div className="w-full md:w-1/2 relative z-10 order-2 md:order-1">
                            <img src="/work.png" alt="Bullet Hell Performance" className="w-full h-auto border border-white/20 shadow-2xl" />
                            <div className="absolute -bottom-4 -right-4 bg-[#F4F1DE] text-[#0B090A] font-mono text-[10px] tracking-widest px-3 py-1">
                                FIG 02: STRESS TEST
                            </div>
                        </div>
                        <div className="w-full md:w-1/2 order-1 md:order-2 text-[#F4F1DE]">
                            <span className="font-mono text-[#660708] text-xs tracking-widest mb-4 block">02 // PERFORMANCE</span>
                            <h3 className="text-3xl md:text-4xl font-serif italic font-bold mb-6">Taking out the trash.</h3>
                            <p className="font-sans font-light text-[#F4F1DE]/70 leading-relaxed mb-6">
                                If you don't delete bullets after they leave the screen, the computer runs out of memory and crashes.
                            </p>
                            <p className="font-sans font-light text-[#F4F1DE]/70 leading-relaxed">
                                I built a "Mark and Sweep" system. During combat, destroyed ships are silently flagged in the background. At the end of every frame, a cleanup crew safely deletes them from the system memory, keeping gameplay flawlessly smooth.
                            </p>
                        </div>
                    </div>
                </section>

                {/* SECTION 3: VISUAL ENGINEERING (Light Theme Update) */}
                <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#3E2723]/20 bg-[#F4F1DE]">
                    
                    {/* TEXT ON LEFT */}
                    <div className="lg:col-span-5 p-8 lg:p-16 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[#3E2723]/20">
                        <span className="font-mono text-[#660708] text-xs tracking-widest mb-4 block">03 // VISUAL ENGINEERING</span>
                        <h3 className="text-4xl lg:text-5xl font-serif italic font-bold text-[#0B090A] mb-6 leading-tight">
                            Total Creative Control.
                        </h3>
                        <p className="font-sans font-light text-[#3E2723] leading-relaxed text-lg mb-8">
                            A System Architect must also be an artist. I designed every asset pixel-by-pixel to ensure the visual language matched the aggressive nature of the gameplay.
                        </p>
                        <a href="https://github.com/coffeebrowncat/GalaxyWars" target="_blank" rel="noopener noreferrer" className="inline-block border border-[#3E2723] text-[#0B090A] hover:bg-[#0B090A] hover:text-[#F4F1DE] px-6 py-4 font-mono text-xs tracking-[0.3em] uppercase transition-colors text-center w-max">
                            Inspect Repository ↗
                        </a>
                    </div>

                    {/* LIGHT EDITORIAL ASSET GRID ON RIGHT */}
                    <div className="lg:col-span-7 bg-[#EAE6D5]/30 relative p-8 lg:p-16 flex items-center justify-center">
                        
                        {/* Blueprint Grid Overlay */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,#3E272310_1px,transparent_1px),linear-gradient(to_bottom,#3E272310_1px,transparent_1px)] bg-[size:40px_40px]"></div>

                        <div className="w-full max-w-2xl grid grid-cols-2 md:grid-cols-3 gap-4 relative z-10">
                            
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[minmax(150px,auto)] col-span-2 md:col-span-3">

                            <div className="aspect-square bg-[#050505] border border-white/10 flex flex-col items-center justify-center relative group overflow-hidden hover:border-[#D4AF37]/50 transition-colors">
                                <div className="absolute top-3 left-3 font-mono text-[8px] text-[#D4AF37] tracking-widest">UNIT_01</div>
                                <div className="relative z-10 p-4 transition-transform duration-500 group-hover:scale-110">
                                    <div className="absolute inset-0 bg-pink-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <img src="/ship.png" alt="Player Ship" className="w-16 h-16 object-contain pixelated rendering-pixelated" />
                                </div>
                                <div className="absolute bottom-0 w-full text-center py-2 font-mono text-[10px] text-white/40 bg-white/5 backdrop-blur-sm translate-y-full group-hover:translate-y-0 transition-transform">
                                    STRIKER_MK1
                                </div>
                            </div>

                            {/* 2. ENEMY (Standard Size) */}
                            <div className="aspect-square bg-[#050505] border border-white/10 flex flex-col items-center justify-center relative group overflow-hidden hover:border-cyan-500/50 transition-colors">
                                <div className="absolute top-3 left-3 font-mono text-[8px] text-cyan-500 tracking-widest">HOSTILE</div>
                                <div className="relative z-10 p-4 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-12">
                                    <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <img src="/enemyShip.png" alt="Enemy Ship" className="w-16 h-16 object-contain pixelated rendering-pixelated" />
                                </div>
                                <div className="absolute bottom-0 w-full text-center py-2 font-mono text-[10px] text-white/40 bg-white/5 backdrop-blur-sm translate-y-full group-hover:translate-y-0 transition-transform">
                                    INTERCEPTOR
                                </div>
                            </div>

                            {/* 3. THE BOSS (MASSIVE: Spans 2 Cols x 2 Rows) */}
                            <div className="md:col-span-2 md:row-span-2 bg-[#050505] border border-white/10 flex flex-col items-center justify-center relative group overflow-hidden hover:border-purple-500/50 transition-colors min-h-[300px]">
                                <div className="absolute top-6 left-6 font-mono text-xs text-purple-500 tracking-[0.3em] uppercase">Threat_Lvl_Max</div>
                                <div className="relative z-10 p-8 transition-transform duration-[3s] group-hover:scale-105 group-hover:rotate-6">
                                    <div className="absolute inset-0 bg-purple-500/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <img src="/boss.png" alt="Boss Entity" className="w-56 h-56 object-contain pixelated rendering-pixelated drop-shadow-[0_0_15px_rgba(168,85,247,0.3)]" />
                                </div>
                                <div className="absolute bottom-6 right-6 font-mono text-xs text-white/30 text-right">
                                    <div>CLASS: SINGULARITY</div>
                                    <div>HP: 50,000</div>
                                </div>
                            </div>

                            {/* 4. THE SHIELD */}
                            <div className="aspect-square bg-[#050505] border border-white/10 flex flex-col items-center justify-center relative group overflow-hidden hover:border-blue-500/50 transition-colors">
                                <div className="absolute top-3 left-3 font-mono text-[8px] text-blue-500 tracking-widest">MODIFIER</div>
                                <div className="relative z-10 p-4 transition-transform duration-500 group-hover:scale-110">
                                    <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <img src="/shield.png" alt="Shield Powerup" className="w-20 h-20 object-contain pixelated rendering-pixelated" />
                                </div>
                                <div className="absolute bottom-0 w-full text-center py-2 font-mono text-[10px] text-white/40 bg-white/5 backdrop-blur-sm translate-y-full group-hover:translate-y-0 transition-transform">
                                    DEFENSE_MATRIX
                                </div>
                            </div>

                            {/* 5. THE PROJECTILE */}
                            <div className="aspect-square bg-[#050505] border border-white/10 flex flex-col items-center justify-center relative group overflow-hidden hover:border-red-500/50 transition-colors">
                                <div className="absolute top-3 left-3 font-mono text-[8px] text-red-500 tracking-widest">AMMUNITION</div>
                                <div className="relative z-10 p-4 transition-transform duration-500 group-hover:scale-125 group-hover:-translate-y-2">
                                    <div className="absolute inset-0 bg-red-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <img src="/bullet.png" alt="Projectile" className="w-16 h-16 object-contain pixelated rendering-pixelated" />
                                </div>
                                <div className="absolute bottom-0 w-full text-center py-2 font-mono text-[10px] text-white/40 bg-white/5 backdrop-blur-sm translate-y-full group-hover:translate-y-0 transition-transform">
                                    PLASMA_BOLT
                                </div>
                            </div>

                            </div>

                        </div>
                        
                        <div className="absolute bottom-6 right-6 bg-[#F4F1DE] text-[#0B090A] font-mono text-[10px] tracking-widest px-3 py-1 border border-[#3E2723]/20 z-20">
                            FIG 03: ASSET ENGINEERING
                        </div>
                    </div>
                </section>
            </main>
    
            {/* NEXT PROJECT FOOTER */}
            <div onClick={onNext} className="bg-[#0B090A] text-[#F4F1DE] p-8 md:p-16 cursor-pointer hover:bg-[#211715] transition-colors duration-500 group">
                <div className="flex justify-between items-end border-b border-[#F4F1DE]/20 pb-4 mb-8">
                    <span className="font-mono text-xs tracking-[0.3em] text-[#F4F1DE]/50 uppercase">Next Deployment</span>
                    <span className="font-mono text-xs tracking-widest text-[#F4F1DE]/50">002</span>
                </div>
                <div className="flex justify-between items-center">
                    <h2 className="text-5xl md:text-[8vw] font-serif italic font-black uppercase leading-none group-hover:translate-x-4 transition-transform duration-500">
                        FREQUENCY XX
                    </h2>
                    <span className="text-4xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">→</span>
                </div>
            </div>
        </div>
    );
};
export default ProjectOverdrive;