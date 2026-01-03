import React from 'react';
import SectionHeader from '../../components/ui/SectionHeader';
import ContactForm from '../../components/ui/ContactForm';
import ProjectCard from '../../components/ui/ProjectCard';
import { motion } from 'framer-motion';
import { ShieldCheck, Users, Leaf, Home, Heart, TrendingUp } from 'lucide-react';
import HousingHero from '../../assets/images/housing-hero.png';

const HousingHome = () => {
    const projects = [
        { id: 1, title: "Evergreen Commons", location: "Portland, OR", category: "Mixed-Income", status: "Completed", image: HousingHero },
        { id: 2, title: "Unity Heights", location: "Newark, NJ", category: "Family Housing", status: "In Progress", image: HousingHero },
        { id: 3, title: "Liberty Gardens", location: "Philadelphia, PA", category: "Senior Living", status: "Leasing", image: HousingHero },
        { id: 4, title: "River Valley Apartments", location: "Austin, TX", category: "Workforce Housing", status: "Planning", image: HousingHero },
        { id: 5, title: "Harbor View", location: "Seattle, WA", category: "Veteran Housing", status: "Construction", image: HousingHero },
        { id: 6, title: "The Beacon", location: "Atlanta, GA", category: "Supportive Living", status: "Completed", image: HousingHero },
    ];

    return (
        <div className="bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
            {/* Hero */}
            <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={HousingHero}
                        alt="Community Housing"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 dark:bg-black/60" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
                </div>

                <div className="relative z-20 text-center max-w-5xl px-4 mt-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md mb-8 shadow-2xl">
                            <Leaf size={16} className="text-housing-green" />
                            <span className="text-white font-bold text-xs tracking-widest uppercase">Sustainable Living</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl font-black mb-8 text-white tracking-tighter drop-shadow-lg leading-tight">
                            Building Stronger <span className="text-housing-green">Communities</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-200 max-w-3xl mx-auto font-light leading-relaxed drop-shadow-md">
                            Providing high-quality, sustainable affordable housing in partnership with government agencies and local organizations.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Impact Statistics */}
            <section className="py-20 relative overflow-hidden bg-slate-100 dark:bg-slate-900 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { label: "Units Developed", value: "1,200+", icon: <Home className="text-housing-sage" size={32} /> },
                            { label: "Lives Impacted", value: "3,500+", icon: <Users className="text-housing-sage" size={32} /> },
                            { label: "Community Spaces", value: "45", icon: <Heart className="text-housing-sage" size={32} /> },
                            { label: "Investment Value", value: "$450M", icon: <TrendingUp className="text-housing-sage" size={32} /> }
                        ].map((stat, idx) => (
                            <motion.div
                                key={idx}
                                className="glass dark:glass-dark p-8 rounded-2xl text-center border-t-4 border-housing-green hover:-translate-y-2 transition-transform duration-300"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <div className="flex justify-center mb-4">{stat.icon}</div>
                                <div className="text-4xl md:text-5xl font-bold mb-2 text-slate-900 dark:text-white drop-shadow-md">{stat.value}</div>
                                <div className="text-slate-600 dark:text-slate-300 uppercase tracking-wider text-xs font-bold">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission / Values */}
            <section className="py-24 px-4 bg-white dark:bg-slate-900 relative">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        title="Our Mission"
                        subtitle="Dedicated to creating safe, affordable, and thriving living environments."
                        theme="light"
                        accentColor="text-housing-green"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                        {[
                            { icon: <ShieldCheck size={40} />, title: "Trusted Partner", desc: "Proven track record with LIHTC and government housing programs." },
                            { icon: <Users size={40} />, title: "Community Focus", desc: "Designed for the people who live there, fostering connection and growth." },
                            { icon: <Leaf size={40} />, title: "Sustainability", desc: "Green building practices that reduce costs and environmental impact." }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.2 }}
                                className="glass dark:glass-dark p-10 rounded-2xl group hover:border-housing-green/50 transition-all duration-300"
                            >
                                <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center text-housing-green mb-6 group-hover:scale-110 transition-transform">
                                    {item.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-housing-green transition-colors">{item.title}</h3>
                                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Community Stories (NEW) */}
            <section className="py-24 px-4 bg-slate-50 dark:bg-slate-800 border-y border-slate-200 dark:border-slate-700">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader title="Community Voices" theme="light" accentColor="text-housing-sage" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                        {[
                            { quote: "This isn't just an apartment, it's a launchpad for my family's future.", author: "Maria R.", role: "Resident, Unity Heights" },
                            { quote: "HIG understands that affordable housing needs to be dignified and beautiful.", author: "James Chen", role: "City Planner" }
                        ].map((story, i) => (
                            <div key={i} className="glass dark:glass-dark p-10 rounded-tr-[50px] rounded-bl-[50px] rounded-tl-2xl rounded-br-2xl border-l-8 border-housing-green relative">
                                <div className="absolute top-8 left-8 text-6xl text-housing-green/20 font-serif">"</div>
                                <p className="text-xl text-slate-700 dark:text-slate-200 italic mb-6 relative z-10 leading-relaxed font-light">{story.quote}</p>
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-white text-lg">{story.author}</h4>
                                    <p className="text-housing-green text-sm font-bold uppercase">{story.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Portfolio */}
            <section className="py-24 px-4 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        title="Recent Developments"
                        theme="light"
                        accentColor="text-housing-green"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                        {projects.map(p => (
                            <ProjectCard key={p.id} {...p} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Government Contact */}
            <section className="py-24 px-4 relative overflow-hidden transition-colors duration-300">
                <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900 transition-colors duration-300" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=2067&auto=format&fit=crop')] bg-cover bg-center opacity-10 dark:opacity-20 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-tr from-housing-green/10 to-transparent pointer-events-none" />
                <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-housing-green/10 rounded-full blur-3xl pointer-events-none" />
                <div className="max-w-3xl mx-auto relative z-10">
                    <SectionHeader
                        title="Public Agency Inquiries"
                        subtitle="Contact us regarding RFPs, partnerships, or housing commission programs."
                        theme="light"
                        accentColor="text-housing-sage"
                    />
                    <ContactForm />
                </div>
            </section>
        </div>
    );
};

export default HousingHome;
