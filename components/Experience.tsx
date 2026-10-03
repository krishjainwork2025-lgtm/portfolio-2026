"use client";
import React from 'react';
import InstagramCreator from './InstagramCreator';

export default function Experience() {
    const experiences = [
        { title: "Sales Development Representative", company: "Canonical", location:"Melbourne, AU", date: "May 2026 - Present" },
        { title: "Marketing Intern", company: "PaperLab", location:"Melbourne, AU", date: "Feb 2025 - April 2026" },
        { title: "WorkHub Intern", company: "BMW Group", location:"Melbourne, AU", date: "Mar 2025 – June 2025" },
        { title: "Project Consultant", company: "KPMG Australia", location:"Melbourne, AU", date: "Mar 2025 – June 2025" },
        { title: "Retail Assistant", company: "Woolworths", location:"Melbourne, AU", date: "Jan 2024 - Nov 2024" },
        { title: "Business Development Associate", company: "Exmart International", location:"Delhi, IN", date: "Nov 2023 – June 2025" },
    ];

    const education = {
        degree: "Bachelor of Commerce",
        majors: "Double Major: Marketing and Finance",
        honours: "First Class Honours",
        university: "University of Melbourne"
    };

    const extracurriculars = [
        { title: "Founder of Spoonfeed", desc: "Developed and validated an MVP as part of Enactus Melbourne’s EnAccelerator Cohort 2." },
        { title: "Amber Student Ambassador", desc: "Developed social content reaching 40,000+ plays and conducted 10 accommodation video shoots." },
        { title: "AI Generalist", desc: "Delivered AI automation solutions to streamline content, leads, and workflows for 3 small businesses." },
        { title: "Corporate Relations Officer", desc: "Secured sponsorships & launched marketing consultancy for University of Melbourne student clubs." },
        { title: "Founder of TheMe4YouProject", desc: "Donated 800+ items and raised $8.5k across community & menstrual awareness initiatives, leading a group of 30 people." }
    ];

    const softwareSkills = [
        { name: "Excel", level: "Advanced", width: "95%" },
        { name: "Adobe", level: "Proficient", width: "85%" },
        { name: "Capcut", level: "Proficient", width: "85%" },
        { name: "Canva", level: "Proficient", width: "85%" },
        { name: "GA4", level: "Proficient", width: "85%" },
        { name: "Mailchimp", level: "Intermediate", width: "65%" },
        { name: "Salesforce", level: "Intermediate", width: "65%" }
    ];



    return (
        <section className="relative w-full min-h-screen bg-[#121212] py-32 px-6 md:px-12 z-20 border-t border-white/5">
            <div className="max-w-6xl mx-auto">
                
                {/* Centered Timeline for Experience */}
                <div className="mb-32">
                    <h3 className="text-5xl md:text-7xl font-bold tracking-tighter mb-16 text-center text-white drop-shadow-lg">Experience</h3>
                    
                    <div className="relative flex flex-col items-center w-full pb-8">
                        {/* Timeline Center Line */}
                        <div className="absolute border-r border-white/20 h-full left-1/2 -translate-x-1/2"></div>
                        
                        {experiences.map((exp, i) => (
                            <div key={i} className="relative w-full md:w-8/12 lg:w-7/12 flex flex-col items-center mb-8 group">
                                
                                {/* Timeline Node */}
                                <div className="z-20 w-4 h-4 rounded-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.6)] mb-4 group-hover:scale-125 transition-transform duration-300"></div>
                                
                                {/* Content Card */}
                                <div className="w-full rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md p-6 md:p-8 text-center transition-all duration-300 hover:bg-white/[0.04] hover:border-white/20 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(255,255,255,0.03)] focus:outline-none">
                                    <p className="text-xs md:text-sm text-green-400 font-medium mb-1 tracking-wide">{exp.date}</p>
                                    <h4 className="text-xl md:text-2xl font-bold text-white mb-3">{exp.title}</h4>
                                    <div className="flex flex-col md:flex-row justify-center items-center gap-1 md:gap-3 text-white/60 text-sm md:text-base">
                                        <span className="font-medium text-white/90">{exp.company}</span>
                                        <span className="hidden md:inline text-white/20">•</span>
                                        <span>{exp.location}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sub-sections Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
                    {/* Education & Skills left column */}
                    <div className="space-y-16">
                        <div>
                            <h3 className="text-3xl font-bold tracking-tighter mb-8 text-white relative inline-block">
                                Education
                                <div className="absolute -bottom-2 left-0 w-1/3 h-1 bg-green-500 rounded-full"></div>
                            </h3>
                            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-8 hover:border-white/20 transition-all duration-300">
                                <h4 className="text-2xl font-medium text-white mb-2">{education.university}</h4>
                                <p className="text-green-400 font-medium text-lg mb-3">{education.degree}</p>
                                <p className="text-white/70">{education.majors}</p>
                                <div className="mt-6 inline-block rounded-full bg-white/5 px-4 py-1 border border-white/10 text-white/70 text-sm">
                                    🏆 {education.honours}
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-3xl font-bold tracking-tighter mb-8 text-white relative inline-block">
                                Technical Skills
                                <div className="absolute -bottom-2 left-0 w-1/3 h-1 bg-teal-400 rounded-full"></div>
                            </h3>
                            <div className="space-y-6 bg-white/[0.02] border border-white/10 rounded-3xl p-8">
                                {softwareSkills.map((skill, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-white font-medium">{skill.name}</span>
                                            <span className="text-xs text-white/40 uppercase tracking-wider">{skill.level}</span>
                                        </div>
                                        <div className="w-full bg-white/10 rounded-full h-1.5">
                                            <div className="bg-gradient-to-r from-teal-400 to-green-500 h-1.5 rounded-full" style={{ width: skill.width }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Extracurriculars & Languages right column */}
                    <div className="space-y-16">
                        <div>
                            <h3 className="text-3xl font-bold tracking-tighter mb-8 text-white relative inline-block">
                                Extra-Curriculars
                                <div className="absolute -bottom-2 left-0 w-1/3 h-1 bg-green-500 rounded-full"></div>
                            </h3>
                            <div className="space-y-4">
                                {extracurriculars.map((ach, i) => (
                                    <div key={i} className="group rounded-3xl border border-white/10 bg-white/[0.02] p-8 hover:bg-white/[0.04] hover:border-white/20 transition-all duration-300">
                                        <h4 className="text-xl font-bold text-white mb-3 group-hover:text-green-300 transition-colors">{ach.title}</h4>
                                        <p className="text-white/60 leading-relaxed text-sm">{ach.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>


                    </div>
                </div>

                <InstagramCreator />

                {/* Contact Section */}
                <div className="pt-12 border-t border-white/5 text-center">
                    <h3 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 text-white">Get in Touch</h3>
                    <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-12 text-white/70">
                        <a href="mailto:Krishjainwork2025@gmail.com" className="text-xl md:text-2xl hover:text-white transition-colors">Krishjainwork2025@gmail.com</a>
                        <span className="hidden md:block text-white/20">|</span>
                        <a href="https://www.linkedin.com/in/krishjain2023" target="_blank" rel="noopener noreferrer" className="text-xl md:text-2xl hover:text-white transition-colors">Check my Linkedin</a>
                        <span className="hidden md:block text-white/20">|</span>
                        <a href="tel:+61481329289" className="text-xl md:text-2xl hover:text-white transition-colors">+61 481 329 289</a>
                    </div>
                    <p className="mt-16 text-white/20 text-sm font-mono tracking-widest uppercase">© 2025 Krish Jain</p>
                </div>

            </div>
        </section>
    );
}
