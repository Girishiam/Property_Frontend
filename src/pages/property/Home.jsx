import React from 'react';
import SectionHeader from '../../components/ui/SectionHeader';
import ContactForm from '../../components/ui/ContactForm';
import { motion } from 'framer-motion';
import { CheckCircle, BarChart3, Wrench, Quote, ShieldCheck, Users, Building2 } from 'lucide-react';
import PropertyHero from '../../assets/images/property-hero.png';

const PropertyHome = () => {
    const services = [
        { icon: <BarChart3 size={40} />, title: "Financial Reporting", desc: "Transparent, real-time access to property performance metrics." },
        { icon: <ShieldCheck size={40} />, title: "Risk Management", desc: "Proactive compliance and insurance oversight to protect your assets." },
        { icon: <Users size={40} />, title: "Tenant Relations", desc: "Building community and retention through superior service." },
        { icon: <Building2 size={40} />, title: "Maintenance", desc: "24/7 facility management assuring safety and longevity." },
        { icon: <Wrench size={40} />, title: "Capital Improvements", desc: "Strategic planning for long-term asset value enhancement." },
        { icon: <Quote size={40} />, title: "Legal Compliance", desc: "Navigating complex regulatory environments with expert counsel." },
    ];

    return (
        <div className="bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
            {/* Hero */}
            <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={PropertyHero}
                        alt="Property Management"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 dark:bg-black/60" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
                </div>

                <div className="relative z-20 text-center max-w-4xl px-4 text-white mt-20">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-block px-6 py-2 mb-8 rounded-full border border-white/20 bg-white/10 backdrop-blur-md shadow-2xl">
                            <span className="text-white font-mono text-xs tracking-[0.2em] uppercase">System Operational</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight drop-shadow-lg leading-tight">
                            Property <span className="text-property-blue">Intelligence</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-200 font-light max-w-2xl mx-auto leading-relaxed drop-shadow-md">
                            Data-driven operational excellence for government and corporate portfolios.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Tech Stack (NEW) */}
            <section className="py-20 bg-slate-100 dark:bg-slate-900 relative overflow-hidden border-b border-slate-200 dark:border-white/5 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center items-center">
                        <div className="col-span-1 md:col-span-3 mb-8">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Powered by PropTech</h2>
                            <div className="h-1 w-20 bg-property-blue mx-auto rounded-full" />
                        </div>
                        {[
                            { title: "IoT Sensors", desc: "Real-time building health monitoring" },
                            { title: "AI Analytics", desc: "Predictive maintenance algorithms" },
                            { title: "Cloud Portal", desc: "Instant tenant & owner access" }
                        ].map((tech, i) => (
                            <motion.div
                                key={i}
                                className="glass dark:glass-dark p-6 rounded-2xl border border-property-blue/20 hover:border-property-blue/60 transition-colors"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <h3 className="text-xl font-bold text-property-blue mb-2">{tech.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 text-sm">{tech.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24 px-4 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        title="Comprehensive Management"
                        subtitle="Optimizing asset value throughout the property lifecycle."
                        theme="light"
                        accentColor="text-property-blue"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
                        {services.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="p-8 rounded-2xl glass dark:glass-dark hover:border-property-blue/50 transition-all group"
                            >
                                <div className="text-property-blue dark:text-property-silver mb-6 group-hover:scale-110 transition-transform bg-blue-50 dark:bg-slate-800 w-16 h-16 rounded-xl flex items-center justify-center shadow-lg">
                                    {item.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-property-blue transition-colors">{item.title}</h3>
                                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Client Trust / Testimonials */}
            <section className="py-24 px-4 bg-slate-50 dark:bg-slate-800 relative">
                <div className="max-w-7xl mx-auto flex flex-col items-center relative z-10">
                    <SectionHeader
                        title="Client Trust"
                        theme="light"
                        accentColor="text-property-blue"
                        center={true}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 w-full max-w-5xl">
                        {[
                            { quote: "Their proactive approach to maintenance has saved us thousands annually.", author: "James Peterson", role: "Board President, The Summit" },
                            { quote: "Transparency in financial reporting is unmatched. We always know where we stand.", author: "Linda Wu", role: "Asset Manager, Wu Holdings" }
                        ].map((t, i) => (
                            <div key={i} className="glass dark:glass-dark p-10 rounded-2xl shadow-xl relative border-t-2 border-property-blue">
                                <Quote className="absolute top-6 right-6 text-property-blue/10" size={64} />
                                <p className="text-slate-700 dark:text-slate-200 text-xl italic mb-8 relative z-10 font-light">"{t.quote}"</p>
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-white text-lg">{t.author}</h4>
                                    <p className="text-property-blue text-sm font-bold uppercase tracking-wider">{t.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 px-4 relative overflow-hidden transition-colors duration-300">
                <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900 transition-colors duration-300" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop')] bg-cover bg-center opacity-10 dark:opacity-20 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-bl from-property-blue/10 to-transparent pointer-events-none" />
                <div className="max-w-3xl mx-auto relative z-10">
                    <SectionHeader
                        title="Request a Proposal"
                        subtitle="Let us demonstrate how we can add value to your portfolio."
                        theme="light"
                        accentColor="text-property-blue"
                    />
                    <ContactForm />
                </div>
            </section>
        </div>
    );
};

export default PropertyHome;
