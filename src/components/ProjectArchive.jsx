import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useEffect } from 'react';

// --- INTERACTIVE WIDGET: THE PHYSICS DEMO ---
// This allows laymen to physically feel the math you wrote without reading code.
const InteractiveTiltDemo = () => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [-100, 100], [15, -15]);
    const rotateY = useTransform(x, [-100, 100], [-15, 15]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set(e.clientX - centerX);
        y.set(e.clientY - centerY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <div 
            className="w-full h-full min-h-[400px] flex flex-col items-center justify-center perspective-[1000px] cursor-crosshair relative"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="absolute top-8 left-8 flex items-center gap-3">
                <span className="w-2 h-2 bg-[#F4F1DE] rounded-full animate-pulse"></span>
                <span className="font-mono text-[10px] text-[#F4F1DE]/50 uppercase tracking-widest">Interactive Tilt Engine</span>
            </div>

            <motion.div 
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="w-64 h-64 md:w-80 md:h-80 rounded-full border border-[#F4F1DE]/20 bg-gradient-to-tr from-[#111] to-[#222] shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-center relative"
            >
                {/* Vinyl Grooves */}
                <div className="absolute inset-2 rounded-full border border-[#F4F1DE]/5"></div>
                <div className="absolute inset-6 rounded-full border border-[#F4F1DE]/5"></div>
                <div className="absolute inset-10 rounded-full border border-[#F4F1DE]/5"></div>
                
                {/* Record Center */}
                <div className="w-24 h-24 rounded-full bg-[#660708] flex items-center justify-center shadow-inner" style={{ transform: "translateZ(20px)" }}>
                    <div className="w-4 h-4 bg-[#0B090A] rounded-full"></div>
                </div>

                <div className="absolute -bottom-12 font-mono text-[10px] text-[#F4F1DE]/40 tracking-widest">
                    [ HOVER TO FEEL PHYSICS ]
                </div>
            </motion.div>
        </div>
    );
};

const ProjectArchive = ({ onBack, onNext }) => {
    useEffect(() => { window.scrollTo(0, 0); }, []);

    return (
        <div className="bg-[#F4F1DE] text-[#0B090A] min-h-screen font-sans border-x border-[#3E2723]/20 max-w-[1800px] mx-auto relative selection:bg-[#660708] selection:text-white overflow-hidden">
            
            {/* STICKY NAV */}
            <div className="fixed top-0 w-full z-50 px-6 md:px-12 py-6 border-b border-[#3E2723]/20 bg-[#F4F1DE]/90 backdrop-blur-md max-w-[1800px] mx-auto left-1/2 -translate-x-1/2 flex justify-between items-center">
                <button onClick={onBack} className="font-bold font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase hover:text-[#660708] transition-colors">
                    ← Main Directory
                </button>
                <a href="https://birthday-mix.vercel.app" target="_blank" rel="noreferrer" className="flex items-center gap-3 group">
                    <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#0B090A] group-hover:text-[#660708] transition-colors">
                        Launch Live Site
                    </span>
                    <span className="text-xl leading-none text-[#660708] group-hover:translate-x-1 transition-transform">↗</span>
                </a>
            </div>

            {/* HERO SPREAD: Left Text, Right Frame */}
            <header className="grid grid-cols-1 lg:grid-cols-12 min-h-[90vh] pt-20 border-b border-[#3E2723]/20">
                
                {/* Left Column: Typography */}
                <div className="lg:col-span-5 p-8 lg:p-16 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[#3E2723]/20 relative">
                    <span className="font-mono text-[#5D4037] text-xs tracking-[0.3em] uppercase block mb-8">CASE_FILE // 002</span>
                    
                    <h1 className="text-[15vw] lg:text-[8vw] leading-[0.8] font-serif italic font-black uppercase text-[#0B090A] tracking-tighter mb-8">
                        THE <br/>ARCHIVE
                    </h1>
                    
                    <p className="font-sans text-lg lg:text-xl text-[#3E2723] leading-relaxed mb-12 max-w-md">
                        A Spotify playlist gets buried in the algorithm. I wanted to build a digital artifact that felt permanent. A custom vinyl player engineered with physical momentum and mobile-first gestures.
                    </p>

                    <div className="flex gap-8 border-t border-[#3E2723]/10 pt-8 mt-auto">
                        <div>
                            <span className="block font-mono text-[#8D6E63] text-[9px] tracking-widest uppercase mb-1">Architecture</span>
                            <span className="font-serif italic font-bold text-lg text-[#0B090A]">React Physics</span>
                        </div>
                        <div>
                            <span className="block font-mono text-[#8D6E63] text-[9px] tracking-widest uppercase mb-1">Platform</span>
                            <span className="font-serif italic font-bold text-lg text-[#0B090A]">Mobile Web</span>
                        </div>
                    </div>
                </div>

                {/* Right Column: The Exhibit (No stretching, perfect framing) */}
                <div className="lg:col-span-7 bg-[#0B090A] relative flex items-center justify-center p-12 lg:p-24 overflow-hidden">
                    {/* Background Texture/Glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#3E2723]/20 to-transparent mix-blend-screen"></div>
                    
                    <img 
                        src="/gift.png" 
                        alt="The Archive Vinyl" 
                        className="w-full max-w-[600px] h-auto object-contain drop-shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:scale-105 transition-transform duration-1000"
                    />
                    
                    <div className="absolute bottom-8 right-8 text-right">
                        <span className="font-mono text-[10px] tracking-widest text-[#F4F1DE]/50 block">EXHIBIT A</span>
                        <span className="font-serif italic text-[#F4F1DE] text-lg">Digital Pressing</span>
                    </div>
                </div>
            </header>

            <main>
                {/* SECTION 1: INTERACTIVE PHYSICS (Translating tech to laymen) */}
                <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#3E2723]/20 bg-[#0B090A] text-[#F4F1DE]">
                    
                    <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-white/10 relative">
                        {/* The interactive widget replaces static screenshots */}
                        <InteractiveTiltDemo />
                    </div>

                    <div className="lg:col-span-5 p-8 lg:p-16 flex flex-col justify-center">
                        <span className="font-mono text-[#660708] text-xs tracking-widest mb-4 block">01 // TACTILE ENGINE</span>
                        <h3 className="text-4xl lg:text-5xl font-serif italic font-bold mb-6">Breathing Life into Pixels.</h3>
                        <p className="font-sans font-light text-[#F4F1DE]/70 leading-relaxed text-lg mb-6">
                            Static websites feel dead. I wanted this to feel like a physical object sitting inside your screen.
                        </p>
                        <p className="font-sans font-light text-[#F4F1DE]/70 leading-relaxed text-lg">
                            I wrote a custom physics script that tracks your mouse coordinates. As you move around the screen, the mathematical deviation tilts the digital vinyl, giving it a sense of weight and physical presence.
                        </p>
                    </div>

                </section>

                {/* SECTION 2: EDITORIAL COLLAGE (No boring boxes) */}
                <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#3E2723]/20 bg-[#F4F1DE]">
                    
                    <div className="lg:col-span-5 p-8 lg:p-16 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[#3E2723]/20 z-20 bg-[#F4F1DE]">
                        <span className="font-mono text-[#660708] text-xs tracking-widest mb-4 block">02 // MOBILE GESTURES</span>
                        <h3 className="text-4xl lg:text-5xl font-serif italic font-bold mb-6 text-[#0B090A]">Flicking through crates.</h3>
                        <p className="font-sans font-light text-[#3E2723] leading-relaxed text-lg mb-6">
                            Standard browser scrolling feels robotic. To replicate the feeling of flipping through physical records, I stripped out the default scrolling completely.
                        </p>
                        <p className="font-sans font-light text-[#3E2723] leading-relaxed text-lg">
                            I built a custom momentum system. It tracks the velocity of your thumb swipe—the harder you flick, the faster the records spin past you. Simultaneously, it pulls live, randomized metadata to keep the interface feeling like an active transmission.
                        </p>
                    </div>

                    {/* Editorial Overlapping Images Layout */}
                    <div className="lg:col-span-7 p-8 lg:p-24 flex items-center justify-center bg-[#EAE6D5]/30 relative overflow-hidden min-h-[60vh]">
                        {/* Soft structural background grid inside the frame */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,#3E272310_1px,transparent_1px),linear-gradient(to_bottom,#3E272310_1px,transparent_1px)] bg-[size:40px_40px]"></div>

                        {/* Image 1: The Phone (Background/Offset) */}
                        <img 
                            src="/phone.png" 
                            alt="Mobile Velocity" 
                            className="w-[45%] max-w-[220px] h-auto object-contain transform -rotate-6 shadow-2xl relative z-10 hover:rotate-0 hover:scale-105 transition-all duration-700" 
                        />

                        {/* Image 1: The Phone (Background/Offset) */}
                        <img 
                            src="/2.jpg" 
                            alt="Mobile Velocity" 
                            className="w-[55%] max-w-[220px] h-auto object-contain transform -rotate-6 shadow-2xl relative z-10 hover:rotate-0 hover:scale-105 transition-all duration-700" 
                        />

                        {/* Image 1: The Phone (Background/Offset) */}
                        <img 
                            src="/3.jpg" 
                            alt="Mobile Velocity" 
                            className="w-[65%] max-w-[220px] h-auto object-contain transform -rotate-6 shadow-2xl relative z-10 hover:rotate-0 hover:scale-105 transition-all duration-700" 
                        />

                        <div className="absolute top-8 right-8 text-right z-30 bg-[#F4F1DE]/80 backdrop-blur-sm p-2 border border-[#3E2723]/20">
                            <span className="font-mono text-[9px] tracking-widest text-[#5D4037] block">EXHIBIT B & C</span>
                            <span className="font-serif italic font-bold text-[#0B090A]">Momentum & Data</span>
                        </div>
                    </div>

                </section>
            </main>

            {/* MASSIVE NEXT PROJECT FOOTER */}
            <div onClick={onNext} className="bg-[#0B090A] text-[#F4F1DE] p-8 md:p-16 cursor-pointer hover:bg-[#211715] transition-colors duration-500 group">
                <div className="flex justify-between items-end border-b border-[#F4F1DE]/20 pb-4 mb-8">
                    <span className="font-mono text-xs tracking-[0.3em] text-[#F4F1DE]/50 uppercase">Next Deployment</span>
                    <span className="font-mono text-xs tracking-widest text-[#F4F1DE]/50">001</span>
                </div>
                <div className="flex justify-between items-center">
                    <h2 className="text-5xl md:text-[8vw] font-serif italic font-black uppercase leading-none group-hover:translate-x-4 transition-transform duration-500">
                        GALAXY WARS
                    </h2>
                    <span className="text-4xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">→</span>
                </div>
            </div>

        </div>
    );
};

export default ProjectArchive;