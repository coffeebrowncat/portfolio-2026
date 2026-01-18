import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const ProjectArchive = ({ onBack, onNext }) => {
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

            {/* -- 1. HERO SECTION (Main Interface) -- */}
            <div className="relative h-[90vh] w-full overflow-hidden border-b border-[#D4AF37]/20">
                <motion.div style={{ y }} className="absolute inset-0">
                    {/* SCREENSHOT 1: THE MAIN DESKTOP VIEW */}
                    <img
                        src="/gift.png" // Replace with your full desktop screenshot
                        alt="The Archive UI"
                        className="w-full h-full object-cover opacity-60 filter grayscale contrast-125"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black"></div>
                </motion.div>

                <div className="absolute bottom-0 left-0 w-full px-6 pb-12 z-10">
                    <div className="font-mono text-[#D4AF37] text-xs tracking-widest mb-4">CASE STUDY // 002</div>
                    <h1 className="text-[12vw] leading-[0.8] font-sans font-bold uppercase text-white tracking-tighter mix-blend-difference">
                        THE <span className="text-transparent" style={{ WebkitTextStroke: '2px #D4AF37' }}>ARCHIVE</span>
                    </h1>
                </div>
            </div>

            {/* --- 2. THE DETAILS GRID --- */}
            <div className="relative z-10 bg-black border-b border-[#D4AF37]/20">
                <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#D4AF37]/20 border-b border-[#D4AF37]/20">
                    <div className="p-8 text-center">
                        <span className="block font-mono text-[#D4AF37] text-[10px] tracking-widest uppercase mb-2">Build</span>
                        <span className="text-2xl font-sans font-bold">React + Vite</span>
                    </div>
                    <div className="p-8 text-center">
                        <span className="block font-mono text-[#D4AF37] text-[10px] tracking-widest uppercase mb-2">Interaction</span>
                        <span className="text-2xl font-sans font-bold">Physics API</span>
                    </div>
                    <div className="p-8 text-center">
                        <span className="block font-mono text-[#D4AF37] text-[10px] tracking-widest uppercase mb-2">Platform</span>
                        <span className="text-2xl font-sans font-bold">Mobile First</span>
                    </div>
                    <div className="p-8 text-center bg-[#500000] text-white">
                        <span className="block font-mono text-white/70 text-[10px] tracking-widest uppercase mb-2">Status</span>
                        <span className="text-2xl font-sans font-bold">DEPLOYED</span>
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
                            A Spotify link <br />
                            <span className="text-[#D4AF37]">wasn't enough.</span>
                        </h2>
                        <div className="font-goudy text-xl md:text-2xl text-white/70 leading-relaxed space-y-8 max-w-4xl border-l-2 border-[#500000] pl-8">
                            <p>
                                Social media stories expire in 24 hours. A Spotify playlist gets buried in the algorithm. I wanted to build something permanent—a digital artifact that exists outside the timeline, accessible only to her.
                            </p>
                            <p>
                                <strong>The Archive</strong> is a fully interactive, custom-coded vinyl player. It isn't just a list of songs; it's a dedicated web application engineered to feel like a physical object. It captures the weight of our memories using 3D physics and kinetic gestures.
                            </p>
                        </div>
                    </div>

                    {/* SECTION 01: THE 3D PHYSICS */}
                    <div>
                        <span className="font-mono text-[#D4AF37] text-xs tracking-widest mb-6 block">01 // THE PHYSICS ENGINE</span>
                        <h3 className="text-4xl font-sans font-bold uppercase text-white mb-8">Calculated Intimacy</h3>

                        <p className="font-sans font-light text-white/80 leading-relaxed max-w-3xl mb-12">
                            I didn't want a static screen. I wanted it to feel like she was holding the record in her hands. I implemented a mouse-tracking event listener that calculates the cursor's deviation from the center of the viewport. These coordinates are mapped to dynamic <code className="text-[#D4AF37]">rotateX</code> and <code className="text-[#D4AF37]">rotateY</code> CSS transforms, creating a hyper-realistic parallax tilt effect.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

                            {/* CODE SNIPPET */}
                            <div className="border border-white/10 bg-[#111] p-6 font-mono text-xs text-white/60 h-full">
                                <p className="mb-2 text-[#500000]">// TILT LOGIC (App.jsx)</p>
                                <p>const handleMouseMove = (e) =&gt; &#123;</p>
                                <p className="pl-4">const xPct = (clientX / width) - 0.5;</p>
                                <p className="pl-4">const yPct = (clientY / height) - 0.5;</p>
                                <p className="pl-4 text-[#D4AF37]">setTilt(&#123; x: yPct * 8, y: xPct * 8 &#125;);</p>
                                <p>&#125;</p>
                            </div>

                            {/* SCREENSHOT 2: THE TILT EFFECT */}
                            <div className="relative aspect-square border border-white/10 overflow-hidden group">
                                <img
                                    src="/tilt.gif" // PUT SCREENSHOT OF TILTED VINYL HERE
                                    alt="3D Tilt Interaction"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute bottom-0 left-0 bg-black/80 px-4 py-2 font-mono text-[10px] text-[#D4AF37]">
                                    FIG A: MOUSE PARALLAX
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* SECTION 02: MOBILE OPTIMIZATION */}
                    <div>
                        <span className="font-mono text-[#D4AF37] text-xs tracking-widest mb-6 block">02 // MOBILE ARCHITECTURE</span>
                        <h3 className="text-4xl font-sans font-bold uppercase text-white mb-8">Optimized for Her Phone</h3>
                        <p className="font-goudy text-xl text-white/70 leading-relaxed max-w-3xl mb-12">
                            She lives on her phone, so "Mobile First" wasn't a buzzword—it was a requirement. I knew a standard scroll wouldn't feel right for a vinyl collection.
                        </p>
                        <p className="font-sans font-light text-white/80 leading-relaxed max-w-3xl mb-8">
                            I bypassed standard scrolling behavior and wrote a custom swipe detection hook. By tracking the delta between <code className="text-[#D4AF37]">touchStartY</code> and <code className="text-[#D4AF37]">touchEndY</code>, I created a velocity-sensitive gesture system. This allows her to "flick" through albums with a natural thumb motion, just like flipping through a crate of records.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            {/* SCREENSHOT 3: MOBILE VIEW */}
                            <div className="relative aspect-[9/16] max-w-[250px] border border-white/10 mx-auto overflow-hidden group">
                                <img
                                    src="/phones.png" // PUT MOBILE SCREENSHOT HERE
                                    alt="Mobile Interface"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute top-4 right-4 w-8 h-8 rounded-full border border-white/30 flex items-center justify-center animate-pulse">
                                    <div className="w-4 h-4 bg-white/50 rounded-full"></div>
                                </div>
                            </div>

                            {/* SWIPE LOGIC */}
                            <div className="border border-white/10 bg-[#111] p-6 font-mono text-xs text-white/60">
                                <p className="mb-2 text-[#500000]">// CUSTOM GESTURE CONTROL</p>
                                <p>const onTouchEnd = () =&gt; &#123;</p>
                                <p className="pl-4">const distance = touchStartY - touchEndY;</p>
                                <p className="pl-4">if (distance &gt; minSwipeDistance) handleNext();</p>
                                <p className="pl-4">if (distance &lt; -minSwipeDistance) handlePrev();</p>
                                <p>&#125;</p>
                            </div>
                        </div>
                    </div>

                    {/* SECTION 03: THE EMOTION (The Transmission) */}
                    <div>
                        <span className="font-mono text-[#D4AF37] text-xs tracking-widest mb-6 block">03 // THE EMOTION</span>
                        <h3 className="text-4xl font-sans font-bold uppercase text-white mb-8">Incoming Transmission</h3>
                        <p className="font-sans font-light text-white/80 leading-relaxed max-w-3xl mb-8">
                            The code serves the feeling. I built a particle system that generates random stars in the background—a nod to our shared late-night conversations.
                        </p>
                        <p className="font-goudy text-xl text-white/70 leading-relaxed max-w-3xl mb-12">
                            The most critical feature is the <strong>"Incoming Transmission"</strong> system. Every time she changes a track, the app randomly fetches a message from a curated array of our inside jokes and memories. It ensures that the experience feels like an active conversation, not just a static playlist.
                        </p>

                        {/* SCREENSHOT 4: TRANSMISSION CLOSE-UP */}
                        <div className="w-full aspect-video bg-[#050505] border border-white/10 flex items-center justify-center relative overflow-hidden group">
                            <img
                                src="/yip.gif" // PUT CLOSE UP OF TOP RIGHT TEXT HERE
                                alt="Incoming Transmission UI"
                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                            />
                            <div className="absolute bottom-4 left-4 font-mono text-[10px] text-[#D4AF37] bg-black/50 px-2 py-1">
                                STATE: DYNAMIC_MESSAGE_FETCH
                            </div>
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
                                "Create a digital love letter. A permanent, secure space for our shared memories and music."
                            </p>
                        </div>

                        {/* Features List */}
                        <div>
                            <span className="font-mono text-[#D4AF37] text-xs tracking-widest uppercase mb-4 block">Core Mechanics</span>
                            <ul className="space-y-4 font-sans font-light text-sm text-white/70">
                                <li className="flex items-center gap-3">
                                    <div className="w-1 h-1 bg-[#D4AF37]"></div>
                                    Dynamic Theme Engine
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-1 h-1 bg-[#D4AF37]"></div>
                                    3D Mouse Parallax
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-1 h-1 bg-[#D4AF37]"></div>
                                    Custom Touch Swipe
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-1 h-1 bg-[#D4AF37]"></div>
                                    Particle Star System
                                </li>
                            </ul>
                        </div>

                        {/* GitHub CTA */}
                        <div className="pt-8 border-t border-[#D4AF37]/20">
                            <a
                                href="https://birthday-mix.vercel.app"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-full py-6 border border-white/20 hover:bg-[#500000] hover:border-[#500000] transition-all group text-center"
                            >
                                <span className="font-mono text-ds tracking-[0.3em] uppercase group-hover:text-white">
                                    Access Source
                                </span>
                            </a>
                        </div>

                    </div>
                </div>

            </div>

            {/* --- 4. FOOTER / NEXT --- */}
            <div
                onClick={onNext}
                className="bg-[#500000] text-white py-32 px-6 cursor-pointer hover:bg-black hover:text-[#D4AF37] transition-colors duration-500"
            >
                <div className="flex justify-between items-end border-b border-black/20 pb-4 mb-4">
                    <span className="font-mono text-xs tracking-widest">NEXT CASE FILE</span>
                    <span className="font-mono text-xs tracking-widest">01</span>
                </div>
                <h2 className="text-[12vw] font-bold uppercase leading-none">
                    GALAXY WARS
                </h2>
            </div>

        </div>
    );
};

export default ProjectArchive;