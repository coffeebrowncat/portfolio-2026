import { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectOverdrive from './components/ProjectOverdrive';
import ProjectArchive from './components/ProjectArchive';

// --- COMPONENT: PROJECT ROW ---
const ProjectItem = ({ title, category, year, image, index, onClick }) => {
    return (
        <div onClick={onClick} className="group relative flex flex-col md:flex-row min-h-[60vh] border-b border-[#D4AF37]/20 cursor-pointer">

            {/* LEFT PANEL */}
            <div className="w-full md:w-[30%] p-8 border-r border-[#D4AF37]/20 flex flex-col justify-between bg-black relative transition-colors duration-500 group-hover:bg-[#500000]">

                <div className="flex justify-between items-center">
                    <span className="font-mono text-[#D4AF37] text-xs tracking-widest group-hover:text-white/50">
                        ( 0{index + 1} )
                    </span>
                    <div className="h-[1px] w-12 bg-[#D4AF37]/30 group-hover:bg-white/30"></div>
                </div>

                <div className="space-y-4 z-10">
                    <h3 className="text-4xl font-serif tracking-widest text-white">{year}</h3>
                    <p className="text-[10px] font-sans tracking-[0.4em] uppercase text-white/60 group-hover:text-white">
                        {category}
                    </p>
                </div>
            </div>

            {/* RIGHT PANEL: Yellow Background, Black Text */}
            {/* CHANGED: bg-[#0a0a0a] -> bg-[#D4AF37] */}
            <div className="w-full md:w-[70%] relative overflow-hidden bg-[#000000]">

                {/* TITLE LAYER */}
                <div className="absolute bottom-8 left-8 z-20">
                    {/* CHANGED: text-white -> text-black */}
                    <h2 className="text-[8vw] font-sans font-bold uppercase text-WHITE leading-[0.8] tracking-tighter mix-blend-hard-light group-hover:text-[#D4AF37] transition-colors duration-500">
                        {title}
                    </h2>
                </div>
            </div>
        </div>
    );
};

function App() {
    const [currentView, setCurrentView] = useState('home'); // 'home', 'overdrive', 'archive'

    // --- ROUTING LOGIC ---
    if (currentView === 'overdrive') {
        return (
            <ProjectOverdrive
                onBack={() => setCurrentView('home')}
                onNext={() => setCurrentView('archive')} // <--- ADDED: Routes to Archive
            />
        );
    }
    if (currentView === 'archive') {
        return (
            <ProjectArchive
                onBack={() => setCurrentView('home')}
                onNext={() => setCurrentView('overdrive')} // <--- ADDED: Routes back to Overdrive (Loop)
            />
        );
    }

    // --- HOME PAGE ---
    return (
        <div className="bg-black text-white min-h-screen font-sans selection:bg-[#500000] selection:text-white overflow-x-hidden relative">

            {/* Texture */}
            <div className="fixed inset-0 opacity-[0.03] pointer-events-none z-[1]"
                style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}>
            </div>

            {/* Grid Lines */}
            <div className="fixed inset-0 grid grid-cols-4 pointer-events-none z-[2] opacity-15 h-full w-full max-w-[1800px] mx-auto border-x border-[#D4AF37]">
                <div className="border-r border-[#D4AF37] h-full"></div>
                <div className="border-r border-[#D4AF37] h-full"></div>
                <div className="border-r border-[#D4AF37] h-full"></div>
            </div>

            <div className="max-w-[1800px] mx-auto relative z-10">

                {/* HERO */}
                <header className="px-6 py-12 md:py-20 border-b border-[#D4AF37]/20 flex flex-col justify-between min-h-screen relative">
                    <div className="flex justify-between items-start">
                        <div className="flex flex-col gap-2">
                            <span className="font-mono text-[#D4AF37] text-xs tracking-[0.3em]">ISLAMABAD // 2026</span>
                            <span className="font-mono text-white/30 text-[10px] tracking-widest">SYS_ONLINE</span>
                        </div>
                        <div className="text-right">
                            <span className="font-mono text-white/40 text-xs tracking-[0.3em] uppercase block">
                                Available for Work
                            </span>
                            <span className="font-mono text-[#500000] text-[10px] tracking-widest block mt-1">
                                INIT_PROTOCOL_V2
                            </span>
                        </div>
                    </div>

                    {/* 2. THE MAIN TYPOGRAPHY (Stacked like the image) */}
                    <div className="flex flex-col z-10 w-full">

                        {/* MERUB: Oswald, Bold, Tight */}
                        <h1 className="text-[16vw] leading-[0.8] font-sans font-bold uppercase tracking-tighter transform scale-y-[0.7] text-white text-left ml-4">
                            MERUB
                        </h1>

                        {/* KHAN: Playfair, Italic, Elegant */}
                        {/* '-mt-2' pulls it up slightly to sit tight against MERUB */}
                        <h1 className="text-[13vw] leading-[0.8] italic font-sans font-bold uppercase text-[#500000] text-left -mt-5 ml-4 md:ml-28"
                            style={{ textShadow: '0 0 30px rgba(80,0,0,0.4)' }}>
                            KHAN
                        </h1>
                    </div>
                    <div className="flex justify-between items-end pb-8">
                        <div className="hidden md:flex flex-col items-center gap-2">
                            <div className="w-[1px] h-16 bg-gradient-to-b from-[#D4AF37] to-transparent"></div>
                            <span className="font-mono text-[10px] text-[#D4AF37] tracking-widest vertical-rl rotate-180">SCROLL TO BREACH</span>
                        </div>
                        <div className="max-w-md text-right">
                            <p className="text-xl md:text-3xl font-serif italic text-white/80 leading-relaxed">
                                Systems Architect & <br /> Creative Developer.
                            </p>
                            <div className="mt-4 flex justify-end gap-2">
                                <span className="inline-block w-2 h-2 bg-[#500000] rounded-full animate-pulse"></span>
                                <span className="inline-block w-2 h-2 bg-[#500000]/50 rounded-full"></span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* PROJECTS */}
                <section>
                    <div className="py-24 px-6 border-b border-[#D4AF37]/20 flex justify-between items-end">
                        <h2 className="text-6xl md:text-8xl font-sans font-bold uppercase tracking-tight text-white/20">
                            Selected <br />
                            <span className="text-white">Works.</span>
                        </h2>
                        <span className="font-mono text-[#D4AF37] text-xs tracking-widest mb-4 hidden md:block">
                    // INDEX OF DEPLOYMENTS
                        </span>
                    </div>

                    <div>
                        {/* 1. OVERDRIVE LINK */}
                        <ProjectItem
                            index={0}
                            title="GALAXY WARS"
                            category="C++ ENGINE"
                            year="2025"
                            image="/game.png"
                            onClick={() => setCurrentView('overdrive')}
                        />

                        {/* 2. ARCHIVE LINK - NOW WORKS! */}
                        <ProjectItem
                            index={1}
                            title="FREQUENCY XX"
                            category="REACT ENCRYPTION"
                            year="2025"
                            image="/gift.jpg"
                            onClick={() => setCurrentView('archive')}
                        />
                    </div>
                </section>

                {/* FOOTER */}
                <footer className="min-h-screen flex flex-col justify-between px-6 py-20 relative overflow-hidden">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[20vw] font-bold text-[#500000]/10 pointer-events-none select-none">
                        END
                    </div>
                    <div>
                        <h2 className="text-[12vw] leading-[0.8] font-bold uppercase text-white mb-8 relative z-10">
                            Let's <br />
                            <span className="text-[#500000] font-sans italic font-bold drop-shadow-[0_0_20px_rgba(80,0,0,0.8)]">
                                Talk.
                            </span>
                        </h2>
                    </div>
                    <div className="flex flex-col md:flex-row justify-between items-end border-t border-[#D4AF37]/20 pt-10 z-10">
                        <a href="mailto:merub.khan006@gmail.com" className="text-2xl md:text-2.5cmdxl font-serif italic text-white hover:text-[#D4AF37] transition-colors">
                            merub.khan006@gmail.com
                        </a>
                        <div className="flex gap-12 text-xs font-bold tracking-[0.3em] uppercase text-[#D4AF37] mt-10 md:mt-0">
                            <a href="https://github.com/coffeebrowncat" className="hover:text-white transition-colors">Github</a>
                            <a href="https://www.linkedin.com/in/merub-khan-832b23365" className="hover:text-white transition-colors">LinkedIn</a>
                            <a href="https://www.instagram.com/bi_ronman/" className="hover:text-white transition-colors">Instagram</a>
                        </div>
                    </div>
                </footer>

            </div>
        </div>
    )
}

export default App;