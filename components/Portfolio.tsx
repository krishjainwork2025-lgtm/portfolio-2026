"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";

interface Project {
    id: number;
    title: string;
    hook: string;
    description: string;
    details: string[];
    role: string;
    image: string;
    gallery?: string[];
    color: string;
    layout?: string;
    imageStyle?: React.CSSProperties;
    link?: string;
}

const projects: Project[] = [
    {
        id: 1,
        title: "EatClub Campaign",
        hook: "New campaign for EatClub Pantry",
        description: "A strategic marketing and UI exploration for a food delivery giant's pantry expansion.",
        details: [
            "Conceptualized app-based notification strategies for the EatClub Pantry service.",
            "Designed UI flows for location-based searches and deal discovery.",
            "Focused on seamless user onboarding and high-conversion pantry layouts."
        ],
        role: "Campaign Strategy",
        image: "/projects/eatclub/eatclub_logo_v2.png",
        gallery: [
            "/projects/eatclub/eatclub_logo_v2.png",
            "/projects/eatclub/eatclub_1.png",
            "/projects/eatclub/eatclub_2.png"
        ],
        color: "from-red-600 to-orange-500",
        imageStyle: { scale: "1.05" }
    },
    {
        id: 2,
        title: "Wavez Branding",
        hook: "Feel the buzz without the booze",
        description: "Complete branding and growth strategy for a premium zero-alcohol beverage line.",
        details: [
            "Defined the core USP: 0% Alcohol, Zero Sugar, 9 Calories.",
            "Allocated 10% of sales to the Dry July Foundation as a core social responsibility pivot.",
            "Crafted the 'Dry July with Wavez' social campaign reaching thousands of health-conscious consumers."
        ],
        role: "Branding & Growth",
        image: "/projects/wavez/wavez_cover_new.png",
        gallery: [
            "/projects/wavez/wavez_cover_new.png",
            "/projects/wavez/wavez_2.png",
            "/projects/wavez/wavez_1.png",
            "/projects/wavez/wavez_3.png",
            "/projects/wavez/wavez_4.png"
        ],
        color: "from-pink-500 to-emerald-600",
        imageStyle: { scale: "1.05" }
    },
    {
        id: 3,
        title: "SpoonFeed Startup",
        hook: "Recipe organization & calorie tracking app",
        description: "Founding and developing an MVP for a SaaS platform simplifying meal planning.",
        details: [
            "Currently in the MVP development stage within the Enactus Melbourne EnAccelerator.",
            "Designed high-fidelity mockups in Figma with a focus on intuitive recipe cards.",
            "Built features for meal planning and automated calorie tracking."
        ],
        role: "Founder / Product Design",
        image: "/projects/spoonfeed/spoonfeed_cover_new.png",
        gallery: [
            "/projects/spoonfeed/spoonfeed_cover_new.png",
            "/projects/spoonfeed/spoonfeed_1.png",
            "/projects/spoonfeed/spoonfeed_2.png",
            "/projects/spoonfeed/spoonfeed_3.png",
            "/projects/spoonfeed_original.png"
        ],
        color: "from-orange-500 to-red-600",
        imageStyle: { scale: "1.02" }
    },
    {
        id: 4,
        title: "PaperLab Internship",
        hook: "Accelerate Knowledge Workflows",
        description: "UI/UX and branding for a VC-backed AI knowledge management platform.",
        details: [
            "Designing and SEO for the official PaperLab website.",
            "Redesigned the homepage to improve onboarding and information accessibility.",
            "Developed investor pitch decks and comprehensive design guidelines.",
            "Created data visualization infographics for marketing and sales pipelines."
        ],
        role: "UI/UX & Branding",
        image: "/projects/paperlab/paperlab_cover_v2.png",
        gallery: [
            "/projects/paperlab/paperlab_cover_v2.png",
            "/projects/paperlab/paperlab_icon.png",
            "/projects/paperlab/paperlab_1.png",
            "/projects/paperlab/paperlab_2.png",
            "/projects/paperlab/paperlab_3.png"
        ],
        color: "from-green-600 to-teal-500",
        imageStyle: { scale: "1.05" },
        link: "https://www.paperlab.ai/"
    },
    {
        id: 5,
        title: "NoticeMe Designs",
        hook: "Visual Branding & UI Exploration",
        description: "Experimental design project exploring fluid interfaces and high-level visual communication.",
        details: [
            "Explored abstract fluid wave patterns for modern digital brand identities.",
            "Focused on refined font pairings and innovative typographic layouts.",
            "Created a library of experimental visual assets for future UI patterns."
        ],
        role: "Visual Design",
        image: "/projects/noticeme/noticeme_1.png",
        gallery: [
            "/projects/noticeme/noticeme_1.png",
            "/projects/noticeme/noticeme_2.png",
            "/projects/noticeme/noticeme_3.png",
            "/projects/noticeme/noticeme_4.png",
            "/projects/noticeme/noticeme_5.png"
        ],
        color: "from-purple-500 to-pink-600"
    }
];

export default function Portfolio() {
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [activeImage, setActiveImage] = useState<string | null>(null);

    const selectedProject = projects.find(p => p.id === selectedId);

    // Reset active image when project changes
    const openProject = (id: number) => {
        const project = projects.find(p => p.id === id);
        setSelectedId(id);
        setActiveImage(project?.image || null);
    };

    return (
        <section className="relative w-full bg-[#121212] py-32 px-6 md:px-12 z-20 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-24"
                >
                    <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-white mb-6">
                        Portfolio
                    </h2>
                    <p className="text-white/40 text-lg md:text-xl max-w-2xl mx-auto uppercase tracking-[0.2em] font-light">
                        Examples of my work
                    </p>
                </motion.div>

                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                    {projects.map((project) => (
                        <motion.div
                            key={project.id}
                            layoutId={`card-${project.id}`}
                            onClick={() => openProject(project.id)}
                            className="group relative rounded-3xl overflow-hidden cursor-pointer border border-white/10 bg-[#1a1a1a] break-inside-avoid mb-8"
                            whileHover={{ y: -10 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                        >
                            {/* Image Background */}
                            <img 
                                src={project.image} 
                                alt={project.title} 
                                className="w-full h-auto transition-transform duration-700 group-hover:scale-110 opacity-100 block"
                                style={project.imageStyle}
                            />
                            
                            {/* Overlay Gradient - Updated to be more subtle and dynamic */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/90 via-[#121212]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                <div className="absolute inset-x-0 bottom-0 p-5 transform translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                    <span className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-1 block">
                                        {project.role}
                                    </span>
                                    <h3 className="text-xl font-bold text-white mb-1">
                                        {project.title}
                                    </h3>
                                    <div className="flex items-center text-white/60 text-xs font-medium">
                                        View Details <ArrowRight size={12} className="ml-2" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                </div>
            </div>

            {/* Modal Overlay */}
            <AnimatePresence>
                {selectedId && selectedProject && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedId(null)}
                            className="fixed inset-0 bg-black/80 backdrop-blur-xl z-[100] cursor-zoom-out"
                        />
                        <motion.div
                            layoutId={`card-${selectedId}`}
                            className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none"
                        >
                            <div className="bg-[#1a1a1a] w-full max-w-4xl h-full max-h-[85vh] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl pointer-events-auto flex flex-col md:flex-row">
                                <div className="w-full md:w-1/2 h-[400px] md:h-full relative overflow-hidden bg-[#0a0a0a] flex flex-col">
                                    <div className="flex-1 relative overflow-hidden flex items-center justify-center">
                                        <AnimatePresence mode="wait">
                                            <motion.img 
                                                key={activeImage}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                src={activeImage || selectedProject.image} 
                                                alt={selectedProject.title} 
                                                className="w-full h-full object-contain"
                                            />
                                        </AnimatePresence>
                                    </div>
                                    
                                    {/* Gallery Thumbnails */}
                                    {selectedProject.gallery && selectedProject.gallery.length > 0 && (
                                        <div className="p-4 bg-white/5 backdrop-blur-md border-t border-white/10 flex gap-3 overflow-x-auto no-scrollbar">
                                            {selectedProject.gallery.map((img, idx) => (
                                                <motion.div
                                                    key={idx}
                                                    whileHover={{ scale: 1.05 }}
                                                    className={`relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border transition-all cursor-pointer group ${activeImage === img ? 'border-green-500 ring-2 ring-green-500/20' : 'border-white/10'}`}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setActiveImage(img);
                                                    }}
                                                >
                                                    <img src={img} alt={`Gallery image ${idx + 1}`} className={`w-full h-full object-cover transition-opacity ${activeImage === img ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'}`} />
                                                </motion.div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
                                    <button 
                                        onClick={() => setSelectedId(null)}
                                        className="absolute top-8 right-8 p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white"
                                    >
                                        <X size={20} />
                                    </button>
                                    
                                    <span className="text-green-400 text-xs uppercase tracking-widest font-bold mb-4 block">
                                        {selectedProject.role}
                                    </span>
                                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                                        {selectedProject.title}
                                    </h2>
                                    <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-10">
                                        {selectedProject.description}
                                    </p>
                                    
                                    <div className="space-y-6">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
                                            <h4 className="text-white font-bold uppercase tracking-widest text-sm">
                                                What I Did
                                            </h4>
                                            {selectedProject.link && (
                                                <a 
                                                    href={selectedProject.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 text-sm font-bold transition-colors group"
                                                >
                                                    Visit Website <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                                </a>
                                            )}
                                        </div>
                                        <ul className="space-y-4">
                                            {selectedProject.details.map((detail, idx) => (
                                                <li key={idx} className="flex items-start text-white/50 text-base">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 mr-3 flex-shrink-0" />
                                                    {detail}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    </div>
                                </div>
                            </motion.div>
                        </>
                )}
            </AnimatePresence>
        </section>
    );
}
