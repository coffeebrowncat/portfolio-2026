import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const ProjectOverdrive = ({ onBack, onNext }) => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: containerRef });

    // Parallax effect for the hero image
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

    return (
        <div ref={containerRef} className="bg-black text-white min-h-screen font-sans selection:bg-[#500000] selection:text-white relative">

            {/* --- GRAIN OVERLAY --- */}
            <div className="fixed inset-0 opacity-[0.05] pointer-events-none z-50"
                style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}>
            </div>

            {/* -- NAVIGATION -- */}
            <div className="fixed top-0 left-0 w-full z-40 px-6 py-6 flex justify-between items-center mix-blend-difference">
                <button
                    onClick={onBack}
                    className="text-[#D4AF37] font-bold font-mono text-xs tracking-[0.3em] uppercase hover:text-white transition-colors"
                >
                    ← Back
                </button>
                <div className="w-2 h-2 bg-[#500000] rounded-full animate-pulse"></div>
            </div>

            {/* -- 1. HERO SECTION -- */}
            <div className="relative h-[85vh] w-full overflow-hidden border-b border-[#D4AF37]/20">
                <motion.div style={{ y }} className="absolute inset-0">
                    <img
                        src="/g.png"
                        alt="Galaxy Wars Hero"
                        className="w-full h-full object-cover opacity-60 filter grayscale"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black"></div>
                </motion.div>

                <div className="absolute bottom-0 left-0 w-full px-6 pb-12 z-10">
                    <div className="font-mono text-[#D4AF37] text-xs tracking-widest mb-4">CASE STUDY // 001</div>
                    <h1 className="text-[12vw] leading-[0.8] font-sans font-bold uppercase text-white tracking-tighter mix-blend-difference">
                        GALAXY<span className="text-transparent" style={{ WebkitTextStroke: '2px #D4AF37' }}>WARS</span>
                    </h1>
                </div>
            </div>

            {/* --- 2. THE DETAILS GRID --- */}
            <div className="relative z-10 bg-black border-b border-[#D4AF37]/20">
                <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#D4AF37]/20 border-b border-[#D4AF37]/20">
                    <div className="p-8 text-center">
                        <span className="block font-mono text-[#D4AF37] text-[10px] tracking-widest uppercase mb-2">Language</span>
                        <span className="text-2xl font-sans font-bold">C++ 17</span>
                    </div>
                    <div className="p-8 text-center">
                        <span className="block font-mono text-[#D4AF37] text-[10px] tracking-widest uppercase mb-2">Library</span>
                        <span className="text-2xl font-sans font-bold">SFML 2.6</span>
                    </div>
                    <div className="p-8 text-center">
                        <span className="block font-mono text-[#D4AF37] text-[10px] tracking-widest uppercase mb-2">Paradigm</span>
                        <span className="text-2xl font-sans font-bold">OOP</span>
                    </div>
                    <div className="p-8 text-center bg-[#500000] text-white">
                        <span className="block font-mono text-white/70 text-[10px] tracking-widest uppercase mb-2">Status</span>
                        <span className="text-2xl font-sans font-bold">COMPLETE</span>
                    </div>
                </div>
            </div>

            {/* --- 3. MAIN CONTENT --- */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 px-6 py-32 max-w-[1800px] mx-auto">

                {/* LEFT: THE MANIFESTO */}
                <div className="md:col-span-8 space-y-32">

                    {/* SECTION: INTRODUCTION */}
                    <div>
                        <h2 className="text-5xl md:text-7xl font-sans font-bold leading-none uppercase mb-12 text-[#e5e5e5]">
                            No Unity. No Unreal. <br />
                            <span className="text-[#D4AF37]">Just raw code.</span>
                        </h2>
                        <div className="font-goudy text-xl md:text-2xl text-white/70 leading-relaxed space-y-8 max-w-4xl border-l-2 border-[#500000] pl-8">
                            <p>
                                Modern game engines hide the complexity of rendering and memory management. I wanted to see the machine naked.
                            </p>
                            <p>
                                <strong>Galaxy Wars</strong> is a C++ implementation of a classic arcade shooter. Every sprite movement, every collision check, and every frame update is manually orchestrated. There is no garbage collector to save you here—only correct pointer management or immediate segmentation faults.
                            </p>
                        </div>
                    </div>

                    {/* SECTION 01: THE ARCHITECTURE */}
                    <div className="border-l-2 border-[#500000] pl-8 py-2">
                        <span className="font-mono text-[#D4AF37] text-xs tracking-widest mb-6 block">01 // THE SYSTEM ARCHITECTURE</span>
                        <h3 className="text-4xl font-sans font-bold uppercase text-white mb-8">Polymorphic Entity Design</h3>

                        <p className="font-sans font-light text-white/80 leading-relaxed max-w-3xl mb-12">
                            The codebase is structured around a strict Object-Oriented hierarchy. The <code className="text-[#D4AF37] bg-white/5 px-1">Entity</code> abstract base class enforces a contract for `update()` and `render()` methods.
                        </p>

                        {/* DIAGRAM VISUALIZATION */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                            <div className="border border-white/20 p-6 bg-[#111]">
                                <div className="font-mono text-[#D4AF37] text-xs mb-4">BASE CLASS</div>
                                <div className="text-2xl font-bold mb-2">Entity</div>
                                <ul className="text-xs font-mono text-white/50 space-y-1">
                                    <li>- sf::Sprite sprite</li>
                                    <li>- sf::Vector2f velocity</li>
                                    <li>+ virtual void update()</li>
                                </ul>
                            </div>
                            <div className="flex flex-col justify-center items-center text-[#500000]">
                                <span className="font-mono text-xs">INHERITS FROM</span>
                                <div className="h-full w-[1px] bg-[#500000] my-2"></div>
                            </div>
                            <div className="border border-white/20 p-6 bg-[#111]">
                                <div className="font-mono text-[#D4AF37] text-xs mb-4">DERIVED CLASSES</div>
                                <div className="space-y-4">
                                    <div>
                                        <div className="font-bold">Player</div>
                                        <div className="text-xs text-white/50">Handles input & weapon state</div>
                                    </div>
                                    <div>
                                        <div className="font-bold">Enemy</div>
                                        <div className="text-xs text-white/50">AI pathfinding & patterns</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <p className="font-goudy text-white/70 leading-relaxed max-w-3xl">
                            By storing all active objects in a single `std::vector&lt;Entity*&gt;`, the game loop can iterate through thousands of diverse objects (ships, bullets, particles) using a single polymorphic call. This creates a highly scalable architecture where new enemy types can be added without modifying the core engine loop.
                        </p>
                    </div>

                    {/* SECTION 02: THE CHALLENGES (Memory & Math) */}
                    <div className="border-l-2 border-[#500000] pl-8 py-2">
                        <span className="font-mono text-[#D4AF37] text-xs tracking-widest mb-6 block">02 // ENGINEERING CHALLENGES</span>
                        <h3 className="text-4xl font-sans font-bold uppercase text-white mb-8">The Memory Leaks & Delta Time</h3>

                        <div className="space-y-12">
                            <div>
                                <h4 className="text-2xl font-goudy italic text-white mb-4">Problem 1: The Frame Rate Independence</h4>
                                <p className="font-sans font-light text-white/80 leading-relaxed max-w-3xl">
                                    Initially, game logic was tied to the CPU speed. On faster computers, the game ran at 2000 FPS, making the game unplayable. I implemented <strong>Delta Time (dt)</strong> integration, scaling all movement vectors by the time elapsed between frames.
                                </p>
                                <div className="mt-4 font-mono text-xs text-[#D4AF37] bg-black border border-white/10 p-4 inline-block">
                                    position += velocity * dt; // Scaling physics by time
                                </div>
                            </div>

                            <div>
                                <h4 className="text-2xl font-goudy italic text-white mb-4">Problem 2: The "Zombie" Pointers</h4>
                                <p className="font-sans font-light text-white/80 leading-relaxed max-w-3xl">
                                    Deleting an object from a `std::vector` while iterating through it is a classic C++ trap that leads to undefined behavior. I implemented a "Mark and Sweep" algorithm: objects are flagged `isDead = true` during the update phase, and a separate clean-up pass safely removes them from memory using `std::remove_if`.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* SECTION 03: VISUAL ENGINEERING */}
                    <div className="border-l-2 border-[#500000] pl-8 py-2">
                        <span className="font-mono text-[#D4AF37] text-xs tracking-widest mb-6 block">03 // VISUAL ENGINEERING</span>
                        <h3 className="text-4xl font-sans font-bold uppercase text-white mb-8">Total Creative Control</h3>
                        <p className="font-goudy text-xl text-white/70 leading-relaxed max-w-3xl mb-12">
                            A System Architect must also be an artist. I designed every asset pixel-by-pixel to ensure the visual language matched the aggressive nature of the gameplay.
                        </p>

                        {/* THE ASSET GRID - AUTO FLOW DENSE fills gaps */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[minmax(150px,auto)]">

                            {/* 1. PLAYER (Standard Size) */}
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

                    {/* SECTION 04: INTERFACE & ENVIRONMENTS (The missing screenshots) */}
                    <div className="border-l-2 border-[#500000] pl-8 py-2">
                        <span className="font-mono text-[#D4AF37] text-xs tracking-widest mb-6 block">04 // INTERFACE & ENVIRONMENTS</span>
                        <h3 className="text-4xl font-sans font-bold uppercase text-white mb-8">The Graphic Terminal</h3>
                        <p className="font-goudy text-xl text-white/70 leading-relaxed max-w-3xl mb-12">
                            I hand-drew every background and UI element to mimic the aesthetic of a CRT terminal breach. The interface isn't just an overlay; it's a state machine that manages transitions between the Menu, Gameplay, and Leaderboard loops.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* SCREEN 1: THE INPUT SYSTEM */}
                            <div className="space-y-4">
                                <div className="relative border border-white/10 group overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10"></div>
                                    <img
                                        src="/system.png"
                                        alt="System Breach UI"
                                        className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <div className="flex justify-between items-start">
                                    <span className="font-mono text-[#D4AF37] text-[10px] tracking-widest uppercase">
                                        FIG A: STRING INPUT HANDLING
                                    </span>
                                    <p className="font-sans text-xs text-white/40 max-w-[200px] text-right">
                                        Custom text-entry logic handling ASCII key codes and buffer limits.
                                    </p>
                                </div>
                            </div>

                            {/* SCREEN 2: THE ENGINE IN ACTION */}
                            <div className="space-y-4">
                                <div className="relative border border-white/10 group overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10"></div>
                                    <img
                                        src="/work.png"
                                        alt="Gameplay Loop"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <div className="flex justify-between items-start">
                                    <span className="font-mono text-[#D4AF37] text-[10px] tracking-widest uppercase">
                                        FIG B: RENDER PIPELINE
                                    </span>
                                    <p className="font-sans text-xs text-white/40 max-w-[200px] text-right">
                                        Managing 100+ entities with collision checks against the custom starfield background.
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* SECTION 05: SYSTEM PERSISTENCE */}
                    <div className="border-l-2 border-[#500000] pl-8 py-2">
                        <span className="font-mono text-[#D4AF37] text-xs tracking-widest mb-4 block">05 // SYSTEM PERSISTENCE</span>
                        <h3 className="text-4xl font-sans font-bold uppercase text-white mb-8">File I/O Serialization</h3>

                        <p className="font-goudy text-white/70 leading-relaxed max-w-3xl mb-8">
                            To ensure the legacy survives, I implemented a custom file handling system. High scores and pilot names are serialized and written to a protected local directory (`scores.dat`), allowing the leaderboard to persist between application restarts.
                        </p>

                        {/* The Proof: Mission Complete Screen */}
                        <div className="relative group overflow-hidden border border-white/10 max-w-2xl">
                            <div className="absolute top-3 left-3 z-10 font-mono text-[10px] text-[#D4AF37] bg-black/50 px-2 py-1 backdrop-blur-md">
                                STATE: GAME_OVER // SCORE_SAVED
                            </div>
                            <img
                                src="/comp.png"
                                alt="Mission Complete Screen"
                                className="w-full h-auto opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                            />
                        </div>
                    </div>

                </div>

                {/* RIGHT: STICKY METADATA */}
                <div className="md:col-span-4 relative hidden md:block">
                    <div className="sticky top-32 border-l border-[#D4AF37]/20 pl-12 space-y-16">

                        {/* Summary */}
                        <div>
                            <span className="font-mono text-[#D4AF37] text-xs tracking-widest uppercase mb-4 block">Project Brief</span>
                            <p className="font-goudy italic text-white/80 text-lg">
                                "Build a scalable, real-time rendering engine and game loop using only C++ standard libraries and SFML."
                            </p>
                        </div>

                        {/* Features List */}
                        <div>
                            <span className="font-mono text-[#D4AF37] text-xs tracking-widest uppercase mb-4 block">Core Features</span>
                            <ul className="space-y-4 font-sans font-light text-sm text-white/70">
                                <li className="flex items-center gap-3">
                                    <div className="w-1 h-1 bg-[#D4AF37]"></div>
                                    Dynamic Enemy Spawning
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-1 h-1 bg-[#D4AF37]"></div>
                                    AABB Collision Detection
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-1 h-1 bg-[#D4AF37]"></div>
                                    Parallax Starfield Background
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-1 h-1 bg-[#D4AF37]"></div>
                                    Local File Persistence (High Scores)
                                </li>
                            </ul>
                        </div>

                        {/* GitHub CTA */}
                        <div className="pt-8 border-t border-[#D4AF37]/20">
                            <a
                                href="https://github.com/coffeebrowncat/GalaxyWars"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-full py-6 border border-white/20 hover:bg-[#500000] hover:border-[#500000] transition-all group text-center"
                            >
                                <span className="font-mono text-s tracking-[0.3em] uppercase group-hover:text-white">
                                    Access Repository
                                </span>
                            </a>
                        </div>

                    </div>
                </div>

            </div>

            {/* --- 4. FOOTER / NEXT --- */}
            <div onClick={onNext}
                className="bg-[#500000] text-white py-32 px-6 cursor-pointer hover:bg-black hover:text-[#D4AF37] transition-colors duration-500">
                <div className="flex justify-between items-end border-b border-black/20 pb-4 mb-4">
                    <span className="font-mono text-xs tracking-widest">NEXT CASE FILE</span>
                    <span className="font-mono text-xs tracking-widest">02</span>
                </div>
                <h2 className="text-[12vw] font-bold uppercase leading-none">
                    FREQUENCY XX
                </h2>
            </div>

        </div>
    );
};

export default ProjectOverdrive;