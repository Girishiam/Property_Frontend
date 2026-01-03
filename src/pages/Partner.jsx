import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Handshake, Globe, Cpu, TrendingUp, ArrowRight, CheckCircle2 } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import ContactForm from '../components/ui/ContactForm';

const Partner = () => {
    const benefits = [
        { icon: <Globe size={32} />, title: "Global Reach", desc: "Access our network of properties and developments across 50+ major cities." },
        { icon: <Cpu size={32} />, title: "Tech Integration", desc: "Deploy your PropTech solutions directly into our smart building infrastructure." },
        { icon: <TrendingUp size={32} />, title: "Capital Access", desc: "Co-investment opportunities with our venture arm for high-growth initiatives." }
    ];

    const tracks = [
        { title: "Technology Partners", items: ["IoT Sensor Integration", "Smart Access Control", "Energy Management"], color: "bg-neon-cyan" },
        { title: "Development Partners", items: ["Joint Venture Construction", "Sustainable Materials", "Architectural Firms"], color: "bg-neon-violet" },
        { title: "Operational Partners", items: ["Facility Services", "Hospitality Management", "Retail Leasing"], color: "bg-neon-fuchsia" }
    ];

    return (
        <div className="bg-slate-50 dark:bg-slate-900 transition-colors duration-300 min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2084&auto=format&fit=crop')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-slate-900/80 dark:bg-slate-900/90" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />

                {/* Animated Gradient Orb */}
                <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-neon-cyan/20 to-neon-violet/20 rounded-full blur-[100px] pointer-events-none"
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />

                <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 border border-neon-cyan/30 rounded-full bg-neon-cyan/10 mb-8 backdrop-blur-sm">
                            <Handshake size={16} className="text-neon-cyan" />
                            <span className="text-neon-cyan font-bold text-xs uppercase tracking-widest">Join the Ecosystem</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight leading-tight">
                            Build the <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-violet text-glow">Future</span> Together
                        </h1>
                        <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
                            Collaborate with HIG Companies to define the next generation of living, hospitality, and property management.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Benefits Grid */}
            <section className="py-24 px-4 relative -mt-32 z-20">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {benefits.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="glass dark:glass-dark p-8 rounded-2xl shadow-xl hover:translate-y-[-5px] transition-transform duration-300 border border-white/20 dark:border-white/5"
                            >
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-slate-100 to-white dark:from-slate-800 dark:to-slate-700 flex items-center justify-center text-slate-900 dark:text-white mb-6 shadow-md">
                                    {item.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{item.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partnership Tracks */}
            <section className="py-24 px-4 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        title="Partnership Tracks"
                        subtitle="Tailored collaboration models designed for mutual growth."
                        theme="light"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                        {tracks.map((track, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.02 }}
                                className="relative p-1 rounded-2xl bg-gradient-to-b from-slate-200 to-transparent dark:from-slate-800 dark:to-transparent"
                            >
                                <div className="bg-slate-50 dark:bg-slate-950 p-8 rounded-xl h-full flex flex-col items-start relative overflow-hidden">
                                    {/* Top Accent Line */}
                                    <div className={`absolute top-0 left-0 right-0 h-1.5 ${track.color}`} />

                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 mt-2">{track.title}</h3>
                                    <ul className="space-y-4 mb-8 flex-grow">
                                        {track.items.map((item, idx) => (
                                            <li key={idx} className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                                                <CheckCircle2 size={18} className="text-slate-400 dark:text-slate-600" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white group hover:opacity-70 transition-opacity">
                                        View Requirements <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Application Section */}
            <section className="py-24 px-4 bg-slate-100 dark:bg-slate-800 relative overflow-hidden transition-colors duration-300">
                <div className="max-w-4xl mx-auto relative z-10">
                    <SectionHeader
                        title="Start the Conversation"
                        subtitle="Submit your proposal or inquiry. Our partnership team reviews applications on a rolling basis."
                        theme="light"
                        center={true}
                    />
                    <div className="mt-12">
                        <ContactForm buttonColor="bg-slate-900 text-white dark:bg-white dark:text-slate-900" />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Partner;
