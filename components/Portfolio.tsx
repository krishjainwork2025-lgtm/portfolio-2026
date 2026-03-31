"use client";
import React, { useState, useEffect } from "react";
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
        description: "Developed a strategic expansion concept for EatClub as part of a university project, introducing a surplus food marketplace (“EatClub Pantry”) to reduce waste and unlock new revenue streams.",
        details: [
            "Identified a market opportunity in surplus food by analysing customer and vendor pain points, proposing a service to monetise unsold inventory while improving affordability and convenience.",
            "Designed the MVP experience within the existing app, including pantry listings, geo-location based discovery, and real-time push notifications to drive on-the-go purchases.",
            "Developed a go-to-market strategy covering pricing, vendor onboarding, and digital promotion, alongside a phased rollout plan to validate demand and scale."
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
        title: "Wavez – Branding & Digital Growth",
        hook: "Feel the buzz without the booze",
        description: "Developed a brand and growth strategy for an adaptogen-based, zero-alcohol beverage targeting wellness-focused consumers",
        details: [
            "Defined the brand positioning and USP for a zero-alcohol beverage, identifying target segments (Gen Z & millennials) and aligning the product with the sober-curious and wellness trend.",
            "Designed a full-funnel digital marketing strategy across Instagram and TikTok, including content planning, influencer collaborations, and a campaign-led activation (Dry July) to drive awareness and engagement.",
            "Translated strategy into execution by outlining content systems, channel mix, and measurable KPIs to guide performance tracking and optimisation."
        ],
        role: "Branding & Growth",
        image: "/projects/wavez/wavez_cover_new.png",
        gallery: [
            "/projects/wavez/wavez_cover_new.png",
            "/projects/wavez/wavez_2.png",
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
        description: "Built and validated an MVP for a recipe organisation and meal planning platform, focused on improving everyday cooking experiences through better structure and usability.",
        details: [
            "Built SpoonFeed from scratch as part of a 12-week incubator (Enactus Melbourne EnAccelerator), taking the idea from concept to early MVP.",
            "Conducted 20+ user interviews to identify pain points and validate a gap in recipe organisation, meal planning, and everyday cooking behaviour.",
            "Designed and developed the product experience with a focus on simplicity, time-saving, and usability, and pitched the startup to an audience of 100+."
        ],
        role: "Founder / Product Design",
        image: "/projects/spoonfeed/spoonfeed_cover_new.png",
        gallery: [
            "/projects/spoonfeed/spoonfeed_cover_new.png",
            "/projects/spoonfeed/spoonfeed_3.png",
            "/projects/spoonfeed/spoonfeed_4.png",
            "/projects/spoonfeed/spoonfeed_5.png"
        ],
        color: "from-orange-500 to-red-600",
        imageStyle: { scale: "1.02" }
    },
    {
        id: 4,
        title: "PaperLab Internship",
        hook: "Accelerate Knowledge Workflows",
        description: "Worked on UI/UX, branding, and growth at a VC-backed AI startup, collaborating closely with the founder and Head of Growth to improve product communication and user experience.",
        details: [
            "Collaborated with the founder and Head of Growth on website redesign, UI/UX, and content to better communicate a highly technical product to its target audience.",
            "Designed and optimised the company website (link), aligning structure, messaging, and SEO with a technical user base.",
            "Created 30+ visual assets and content pieces for LinkedIn, driving product awareness, engagement, and reach.",
            "Conducted 8+ competitive experiments analysing performance and output across tools, translating insights into high-performing LinkedIn content."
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
        description: "Worked with the design team at NoticeMe on experimental visual projects, creating digital artworks and exploring modern design styles across branding and interfaces.",
        details: [
            "Collaborated with the design team to create a range of visual assets and experimental artworks using Canva and Adobe Illustrator.",
            "Explored composition, colour, and typography to design visually engaging and cohesive digital graphics.",
            "Developed a stronger understanding of visual hierarchy, layout systems, and how design elements contribute to brand identity and user experience."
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

    useEffect(() => {
        if (selectedId !== null) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        
        return () => {
            document.body.style.overflow = '';
        };
    }, [selectedId]);

    const selectedProject = projects.find(p => p.id === selectedId);

    // Reset active image when project changes
    const openProject = (id: number) => {
        const project = projects.find(p => p.id === id);
        setSelectedId(id);
        setActiveImage(project?.image || null);
    };

    return (
        <>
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
            </section>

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
                            <div className="relative bg-[#1a1a1a] w-full max-w-4xl h-full max-h-[90vh] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl pointer-events-auto flex flex-col md:flex-row">
                                <button 
                                    onClick={() => setSelectedId(null)}
                                    className="absolute top-4 right-4 md:top-6 md:right-6 p-3 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-md transition-colors text-white z-50"
                                >
                                    <X size={20} />
                                </button>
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
                                <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto relative">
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
        </>
    );
}
