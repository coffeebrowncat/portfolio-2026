import { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectOverdrive from './components/ProjectOverdrive';
import ProjectArchive from './components/ProjectArchive';

// --- COMPONENT: TYPOGRAPHIC PROJECT ROW ---
const ProjectItem = ({ title, category, year, index, onClick }) => {
    // Helper to convert index to Roman Numerals for that chic, archival look
    const romanNumerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
    const roman = romanNumerals[index] || index + 1;

    return (
        <div onClick={onClick} className="group cursor-pointer border-b border-[#3E2723]/20 bg-[#F4F1DE] transition-colors duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2">
                
                {/* LEFT: THE MONOLITHIC COLOR BLOCK (Subtle & Clean) */}
                <div className="relative aspect-square md:aspect-auto md:h-[55vh] border-b md:border-b-0 md:border-r border-[#3E2723]/20 overflow-hidden bg-[#0B090A] group-hover:bg-[#3E2723] flex items-center justify-center transition-colors duration-700">
                    
                    {/* Tiny Roman Numeral - Appears on Hover in the Top Left */}
                    <div className="absolute top-8 left-8 z-20 opacity-0 group-hover:opacity-100 transition-all duration-700 transform -translate-y-2 group-hover:translate-y-0">
                        <span className="font-serif italic font-bold text-[#F4F1DE]/70 text-sm tracking-widest">
                            {roman}.
                        </span>
                    </div>

                    {/* Technical Label - Stays at the bottom */}
                    <div className="absolute bottom-8 left-8 z-20">
                        <span className="px-3 py-1 bg-[#F4F1DE]/10 backdrop-blur-sm text-[#F4F1DE] group-hover:text-[#F4F1DE] font-mono text-[10px] tracking-widest border border-[#F4F1DE]/20 group-hover:border-[#F4F1DE]/40 transition-colors duration-500">
                            DATA_SET_0{index + 1}
                        </span>
                    </div>
                </div>

                {/* RIGHT: THE TYPOGRAPHY BLOCK */}
                <div className="p-8 md:p-12 flex flex-col justify-between group-hover:bg-[#EAE6D5]/40 transition-colors duration-500">
                    <div className="flex justify-between items-start border-b border-[#3E2723]/10 pb-4">
                        <span className="font-mono text-[#5D4037] text-xs tracking-[0.3em] uppercase">{category}</span>
                        <span className="font-serif italic font-bold text-[#3E2723] text-xl">{year}</span>
                    </div>

                    <div className="py-8 md:py-0">
                        <h2 className="text-[10vw] md:text-[5vw] font-serif italic font-black uppercase text-[#0B090A] leading-[0.8] tracking-tighter group-hover:text-[#660708] transition-colors duration-500">
                            {title}
                        </h2>
                    </div>

                    <div className="flex justify-between items-end pt-4 border-t border-[#3E2723]/10">
                        <div className="font-mono text-[10px] tracking-[0.3em] text-[#8D6E63] flex items-center gap-3">
                            <div className="w-8 h-[1px] bg-[#8D6E63] group-hover:w-16 group-hover:bg-[#660708] transition-all duration-500"></div>
                            <span className="group-hover:text-[#660708] transition-colors">DECRYPT CASE STUDY</span>
                        </div>
                        <span className="font-mono text-[3vw] md:text-[1.5vw] text-[#3E2723]/10 font-bold leading-none">
                            0{index + 1}
                        </span>
                    </div>
                </div>

            </div>
        </div>
    );
};

function App() {
    const [currentView, setCurrentView] = useState('home');

    if (currentView === 'overdrive') {
        return <ProjectOverdrive onBack={() => setCurrentView('home')} onNext={() => setCurrentView('archive')} />;
    }
    if (currentView === 'archive') {
        return <ProjectArchive onBack={() => setCurrentView('home')} onNext={() => setCurrentView('overdrive')} />;
    }

    return (
        <div className="bg-[#F4F1DE] text-[#0B090A] min-h-screen font-sans selection:bg-[#660708] selection:text-[#F4F1DE] overflow-x-hidden relative border-x border-[#3E2723]/20 max-w-[1800px] mx-auto">
            
            {/* Soft Structural Gridlines */}
            <div className="fixed inset-0 grid grid-cols-12 pointer-events-none z-[1] opacity-[0.03] max-w-[1800px] mx-auto">
                {[...Array(11)].map((_, i) => (
                    <div key={i} className="border-r border-[#3E2723] h-full"></div>
                ))}
            </div>

            <div className="relative z-10">
                {/* HERO SECTION - 3-COLUMN LAYOUT */}
                <header className="border-b border-[#3E2723]/20 grid grid-cols-1 md:grid-cols-12 min-h-screen">
                    
                    {/* COL 1: The Massive Name */}
                    <div className="md:col-span-6 p-6 md:p-12 border-b md:border-b-0 md:border-r border-[#3E2723]/20 flex flex-col justify-between">
                        <div className="flex flex-col gap-2">
                            <span className="font-mono text-[#5D4037] text-xs tracking-[0.3em]">ISLAMABAD // 2026</span>
                            <span className="font-mono text-[#660708] text-[10px] tracking-widest">SYS_ONLINE</span>
                        </div>

                        <div className="my-20 md:my-0">
                            <h1 className="text-[22vw] md:text-[12vw] leading-[0.7] font-sans font-bold uppercase tracking-tighter text-[#000000]/900">
                                MERUB
                            </h1>
                            <h1 className="text-[18vw] md:text-[10vw] leading-[0.8] italic font-serif font-black uppercase text-[#660708] -mt-4 md:-mt-8 ml-6 md:ml-16">
                                KHAN
                            </h1>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-12 h-[1px] bg-[#3E2723]/30"></div>
                            <span className="font-mono text-[10px] text-[#5D4037] tracking-widest">SCROLL FOR SYSTEMS ARCHIVE</span>
                        </div>
                    </div>

                    {/* COL 2: The Editorial Manifesto */}
                    <div className="md:col-span-3 p-6 md:p-12 border-b md:border-b-0 md:border-r border-[#3E2723]/20 flex flex-col justify-center bg-[#240600]/50">
                        <span className="font-mono text-[#660708] text-[10px] tracking-widest mb-6 block">/// DIRECTIVE</span>
                        <p className="font-sans text-xs md:text-sm text-[#3E2723] text-justify leading-relaxed tracking-wide uppercase">
                            Architecting scalable systems and brutalist digital experiences. Operating at the intersection of low-level engineering and high-fidelity interactive design. No templates. No compromises. Just raw execution and structural elegance.
                        </p>
                        <div className="mt-12 border-t border-[#3E2723]/20 pt-6">
                            <span className="font-mono text-[#5D4037] text-[9px] tracking-[0.2em] uppercase block mb-3">Specialization</span>
                            <ul className="font-serif italic text-lg text-[#0B090A] space-y-1">
                                <li>System Architecture</li>
                                <li>Creative Development</li>
                                <li>Engine Programming</li>
                            </ul>
                        </div>
                    </div>

                    {/* COL 3: The Status Bar */}
                    <div className="md:col-span-3 p-6 md:p-12 flex flex-col justify-between bg-[#240600] text-right">
                        <div>
                            <span className="font-mono text-[#5D4037] text-xs tracking-[0.3em] uppercase block">Available for Work</span>
                            <span className="font-mono text-[#8D6E63] text-[10px] tracking-widest block mt-1">INIT_PROTOCOL_V2</span>
                        </div>

                        <div className="mt-auto">
                            <p className="text-2xl font-serif italic text-[#FFFFFF] leading-tight">
                                Systems Architect & <br/> Creative Developer.
                            </p>
                            <div className="mt-6 flex justify-end gap-3 items-center border-t border-[#3E2723]/10 pt-4">
                                <span className="font-mono text-[9px] tracking-widest text-[#8D6E63]">CORE_ACTIVE</span>
                                <span className="inline-block w-2 h-2 bg-[#660708] rounded-full animate-pulse shadow-[0_0_8px_#660708]"></span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* PROJECTS LIST */}
                <section>
                    <div className="p-6 md:p-12 border-b border-[#3E2723]/20 flex justify-between items-end bg-[#EAE6D5]/20">
                        <h2 className="text-4xl md:text-6xl font-serif italic font-black uppercase tracking-tight text-[#0B090A]">
                            Selected <span className="font-sans font-bold text-[#3E2723]/40">Works.</span>
                        </h2>
                        <span className="font-mono text-[#5D4037] text-xs tracking-widest hidden md:block">
                            // INDEX OF INTELLECTUAL DEPLOYMENTS
                        </span>
                    </div>

                    <div>
                        <ProjectItem index={0} title="GALAXY WARS" category="C++ ENGINE" year="2025" onClick={() => setCurrentView('overdrive')} />
                        <ProjectItem index={1} title="FREQUENCY XX" category="REACT ENCRYPTION" year="2025" onClick={() => setCurrentView('archive')} />
                    </div>
                </section>

                {/* FOOTER */}
                <footer className="grid grid-cols-1 md:grid-cols-12 min-h-[50vh] border-t border-[#3E2723]/20">
                    <div className="md:col-span-9 p-6 md:p-12 border-b md:border-b-0 md:border-r border-[#3E2723]/20 flex flex-col justify-between">
                        <h2 className="text-[12vw] md:text-[8vw] leading-[0.8] font-serif italic font-black uppercase text-[#0B090A]">
                            Let's <br />
                            <span className="text-[#660708]">Talk.</span>
                        </h2>
                        <a href="mailto:merub.khan006@gmail.com" className="text-xl md:text-3xl font-mono tracking-tight text-[#3E2723] hover:text-[#660708] transition-colors mt-12 md:mt-0">
                            merub.khan006@gmail.com
                        </a>
                    </div>
                    <div className="md:col-span-3 p-6 md:p-12 flex flex-col justify-between bg-[#EAE6D5]/30">
                        <span className="font-mono text-[#5D4037] text-xs tracking-widest block border-b border-[#3E2723]/10 pb-4">// REPOSITORIES</span>
                        <div className="flex flex-col gap-4 font-mono text-xs tracking-[0.2em] uppercase text-[#3E2723] my-8 md:my-0">
                            <a href="https://github.com/coffeebrowncat" className="hover:text-[#660708] transition-colors">Github</a>
                            <a href="https://www.linkedin.com/in/merub-khan-832b23365" className="hover:text-[#660708] transition-colors">LinkedIn</a>
                            <a href="https://www.instagram.com/bi_ronman/" className="hover:text-[#660708] transition-colors">Instagram</a>
                        </div>
                        <span className="font-mono text-[10px] text-[#8D6E63] border-t border-[#3E2723]/10 pt-4">©2026 MERUB KHAN</span>
                    </div>
                </footer>
            </div>
        </div>
    );
}

export default App;