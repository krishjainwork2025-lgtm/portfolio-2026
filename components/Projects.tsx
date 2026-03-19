export default function Projects() {
    const projects = [
        { title: "E-commerce Redesign", role: "Frontend Dev", glow: "hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]", img: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=2000&auto=format&fit=crop" },
        { title: "Fintech Dashboard", role: "UI Engineer", glow: "hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop" },
        { title: "Generative AI Platform", role: "Creative Dev", glow: "hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]", img: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2000&auto=format&fit=crop" },
        { title: "3D Product Viewer", role: "WebGL Specialist", glow: "hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]", img: "https://images.unsplash.com/photo-1614729939124-03290b56c9ce?q=80&w=2000&auto=format&fit=crop" },
    ];

    return (
        <section className="relative w-full min-h-screen bg-[#121212] py-32 px-6 md:px-24 z-20 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <h3 className="text-4xl md:text-6xl font-bold tracking-tighter mb-16 text-white leading-tight">
                    Selected <span className="text-white/40">Work</span>
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, i) => (
                        <div 
                            key={i} 
                            style={{ backgroundImage: `url(${project.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                            className={`group relative h-[28rem] rounded-3xl border border-white/10 p-8 flex flex-col justify-end transition-all duration-700 hover:border-white/30 overflow-hidden ${project.glow}`}
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-black/40 to-black/0 transition-opacity duration-500 group-hover:opacity-80"></div>
                            <div className="relative z-10 transform transition-transform duration-500 group-hover:-translate-y-2">
                                <p className="text-sm text-indigo-400 mb-2 font-mono uppercase tracking-widest">{project.role}</p>
                                <h4 className="text-3xl font-medium text-white shadow-black drop-shadow-lg">{project.title}</h4>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
