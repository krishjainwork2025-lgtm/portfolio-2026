"use client";
import React from "react";
import { motion } from "framer-motion";
import { Music as MusicIcon, Instagram, TrendingUp, BarChart } from "lucide-react";

export default function InstagramCreator() {
    return (
        <section className="relative w-full bg-[#121212] py-20 px-6 md:px-12 z-20 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-24">
                    {/* Text Content */}
                    <div className="flex-1 space-y-8 order-2 lg:order-1">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-bold uppercase tracking-widest"
                        >
                            <MusicIcon size={16} /> Personal Project
                        </motion.div>
                        
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-7xl font-bold tracking-tighter text-white"
                        >
                            Instagram Content Creator
                        </motion.h2>

                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-white/60 text-lg md:text-xl leading-relaxed max-w-2xl"
                        >
                            I manage a personal music-focused social media page where I create trend-led content, 
                            test emerging formats, and apply platform analytics to refine strategy. 
                            Leveraging algorithm insights and performance data, I have driven consistent growth 
                            in followers and engagement.
                        </motion.p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="p-6 rounded-3xl border border-white/10 bg-white/[0.02] flex items-start gap-4"
                            >
                                <TrendingUp className="text-green-400 mt-1" size={24} />
                                <div>
                                    <h4 className="text-white font-bold mb-1">Content Strategy</h4>
                                    <p className="text-white/40 text-sm">Testing emerging formats to drive viral growth.</p>
                                </div>
                            </motion.div>
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="p-6 rounded-3xl border border-white/10 bg-white/[0.02] flex items-start gap-4"
                            >
                                <BarChart className="text-green-400 mt-1" size={24} />
                                <div>
                                    <h4 className="text-white font-bold mb-1">Algorithm Insights</h4>
                                    <p className="text-white/40 text-sm">Refining strategy based on deeper analytics.</p>
                                </div>
                            </motion.div>
                        </div>

                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="pt-8"
                        >
                            <a 
                                href="https://www.instagram.com/KRISHJPLAYS" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 text-black font-bold rounded-full hover:bg-green-400 transition-all group shadow-[0_0_20px_rgba(34,197,94,0.3)]"
                            >
                                <Instagram size={20} /> Follow @KRISHJPLAYS
                            </a>
                        </motion.div>
                    </div>

                    {/* QR Code / Visual */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative flex-shrink-0 order-1 lg:order-2"
                    >
                        <div className="absolute inset-0 bg-green-500/20 blur-[100px] rounded-full" />
                        <div className="relative p-4 md:p-8 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[3rem] shadow-2xl">
                            <div className="bg-white p-6 rounded-[2rem] shadow-inner">
                                <img 
                                    src="/music_profile.png" 
                                    alt="Music Profile" 
                                    className="w-48 h-48 md:w-64 md:h-64 object-cover"
                                    style={{ scale: "1.02" }}
                                />
                            </div>
                            <div className="mt-8 text-center italic text-white/40 text-sm font-medium">
                                Scan to visit the page
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
