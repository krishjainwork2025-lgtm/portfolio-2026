"use client";
import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface Props {
    scrollYProgress: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: Props) {
    // Parallax & Opacity for Section 1 (0% to 20%)
    const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.25, 1], [1, 1, 0, 0], { clamp: true });
    const y1 = useTransform(scrollYProgress, [0, 0.25], [0, -150]);
    // Scroll indicator opacity (disappears quickly after scrolling)
    const indicatorOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0], { clamp: true });

    // Parallax & Opacity for Section 2 (30% to 50%)
    const opacity2 = useTransform(scrollYProgress, [0, 0.2, 0.3, 0.45, 0.55, 1], [0, 0, 1, 1, 0, 0], { clamp: true });
    const y2 = useTransform(scrollYProgress, [0.2, 0.55], [100, -100]);

    // Parallax & Opacity for Section 3 (45% to 80%)
    const opacity3 = useTransform(scrollYProgress, [0, 0.45, 0.55, 0.8, 0.9], [0, 0, 1, 1, 0], { clamp: true });
    const y3 = useTransform(scrollYProgress, [0.45, 0.9], [100, -100]);

    return (
        <div className="absolute inset-0 z-10 pointer-events-none">
            {/* Section 1: Center */}
            <motion.div 
                style={{ opacity: opacity1, y: y1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
            >
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 drop-shadow-xl text-white">
                        Krish Jain
                    </h1>
                    <p className="text-lg md:text-2xl text-white/80 font-light drop-shadow-lg">
                        Marketing | Growth | Sales
                    </p>
                </motion.div>
                
                <motion.div 
                    style={{ opacity: indicatorOpacity }}
                    className="absolute bottom-12 flex flex-col items-center animate-bounce text-white/50"
                >
                    <span className="text-xs uppercase tracking-widest mb-2 font-medium">Scroll</span>
                    <ChevronDown size={20} />
                </motion.div>
            </motion.div>

            {/* Section 2: Left Aligned */}
            <motion.div 
                style={{ opacity: opacity2, y: y2 }}
                className="absolute inset-0 flex flex-col items-start justify-center text-left px-8 md:px-32"
            >
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6 max-w-2xl leading-tight text-white drop-shadow-2xl">
                    Welcome to my<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">portfolio.</span>
                </h2>
                <div className="w-24 h-1 bg-white/20 mt-2 backdrop-blur-md rounded-full shadow-[0_0_15px_rgba(34,197,94,0.3)]"></div>
            </motion.div>

            {/* Section 3: Right Aligned */}
            <motion.div 
                style={{ opacity: opacity3, y: y3 }}
                className="absolute inset-0 flex flex-col items-end justify-center text-right px-8 md:px-32"
            >
                <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-6 max-w-2xl leading-tight text-white drop-shadow-2xl">
                    Creating leverage<br/>with <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">marketing.</span>
                </h2>
                <div className="w-24 h-1 bg-white/20 mt-2 self-end backdrop-blur-md rounded-full mt-4 shadow-[0_0_15px_rgba(34,197,94,0.3)]"></div>
            </motion.div>
        </div>
    );
}
