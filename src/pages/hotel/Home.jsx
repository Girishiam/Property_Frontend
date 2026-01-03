import React from 'react';
import SectionHeader from '../../components/ui/SectionHeader';
import ContactForm from '../../components/ui/ContactForm';
import ProjectCard from '../../components/ui/ProjectCard';
import { motion } from 'framer-motion';
import HotelHero from '../../assets/images/hotel-hero.png';

const HotelHome = () => {
    const projects = [
        { id: 1, title: "The Grand Meridian", location: "Chicago, IL", category: "Luxury Urban", status: "Completed", image: HotelHero },
        { id: 2, title: "Azure Coast Resort", location: "Miami, FL", category: "Resort & Spa", status: "In Development", image: HotelHero },
        { id: 3, title: "Highland Boutique", location: "Denver, CO", category: "Boutique Hotel", status: "Planning", image: HotelHero },
        { id: 4, title: "The Obsidian Tower", location: "Tokyo, Japan", category: "Mixed Use", status: "Concept", image: HotelHero },
        { id: 5, title: "Sapphire Bay", location: "Dubai, UAE", category: "Ultra Resort", status: "Construction", image: HotelHero },
        { id: 6, title: "Aurum Palace", location: "London, UK", category: "Historic Reno", status: "Completed", image: HotelHero },
    ];

    return (
        <div className="bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
            {/* Hero Section */}
            <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0 z-0">
                    <img
                        src={HotelHero}
                        alt="Luxury Hotel"
                        className="w-full h-full object-cover transition-transform duration-[20s] hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 dark:bg-black/60" /> {/* Dark overlay for text contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
                </div>

                <div className="relative z-20 text-center max-w-5xl px-4 mt-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-block py-2 px-6 rounded-full border border-white/20 bg-white/10 backdrop-blur-md mb-8 shadow-2xl">
                            <span className="text-white text-sm font-bold tracking-[0.3em] uppercase">Est. 1993</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8 tracking-tight text-white drop-shadow-lg leading-tight">
                            Redefining <span className="italic text-hotel-gold">Hospitality</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-200 font-light max-w-3xl mx-auto leading-relaxed drop-shadow-md">
                            Developing premier hotel assets that deliver exceptional guest experiences and superior returns through design excellence.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Expertise Section */}
            <section className="py-24 px-4 bg-white dark:bg-slate-900 relative">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        title="Our Expertise"
                        subtitle="Delivering value through every stage of the hospitality lifecycle."
                        theme="light"
                        accentColor="text-hotel-gold"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                        {[
                            { title: "Market Analysis", desc: "Deep-dive feasibility studies and competitive landscaping to ensure asset viability." },
                            { title: "Brand Partnerships", desc: "Strategic alliances with top-tier global hotel brands to maximize ADR and occupancy." },
                            { title: "Asset Management", desc: "Operational oversight focused on cost efficiency and guest experience enhancement." }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="glass dark:glass-dark p-10 rounded-2xl group hover:border-hotel-gold/50 transition-all duration-500"
                            >
                                <h3 className="text-3xl font-serif font-bold text-slate-900 dark:text-white mb-6 group-hover:text-hotel-gold transition-colors">{item.title}</h3>
                                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg font-light">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Amenities (NEW) */}
            <section className="py-24 px-4 bg-slate-50 dark:bg-slate-800 relative overflow-hidden">
                <div className="max-w-7xl mx-auto relative z-10">
                    <SectionHeader title="Distinguished Amenities" theme="light" />
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
                        {['Michelin Dining', 'World-Class Spas', 'Rooftop Lounges', 'Private Concierge'].map((amenity, i) => (
                            <div key={i} className="aspect-square glass dark:glass-dark rounded-2xl flex flex-col items-center justify-center p-6 text-center hover:bg-hotel-gold/10 transition-colors cursor-default group border border-white/10 shadow-lg">
                                <span className="text-4xl mb-4 group-hover:scale-110 transition-transform block filter drop-shadow-md">✨</span>
                                <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100">{amenity}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Projects */}
            <section className="py-24 px-4 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        title="Signature Projects"
                        subtitle="A curated portfolio of landmark properties."
                        theme="light"
                        accentColor="text-hotel-gold"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                        {projects.map(p => (
                            <ProjectCard key={p.id} {...p} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership/Team Section */}
            <section className="py-24 px-4 bg-slate-50 dark:bg-slate-800 border-t border-slate-100 dark:border-slate-800">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        title="Executive Leadership"
                        subtitle="Guided by industry veterans with decades of experience."
                        theme="light"
                        accentColor="text-hotel-gold"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mt-12">
                        {[
                            { name: "Robert Caldwell", title: "Managing Partner", role: "Development" },
                            { name: "Elena Rostova", title: "VP of Operations", role: "Management" },
                            { name: "Marcus Thorne", title: "Chief Investment Officer", role: "Acquisitions" }
                        ].map((leader, i) => (
                            <div key={i} className="glass dark:glass-dark p-8 rounded-2xl hover:border-hotel-gold/30 transition-all group">
                                <div className="w-32 h-32 mx-auto bg-gradient-to-br from-hotel-gold to-amber-600 rounded-full mb-6 overflow-hidden flex items-center justify-center shadow-lg group-hover:shadow-hotel-gold/50 transition-all">
                                    <span className="text-4xl font-serif text-white font-bold">{leader.name.charAt(0)}</span>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{leader.name}</h3>
                                <p className="text-hotel-gold text-xs uppercase tracking-wider font-bold mb-4">{leader.title}</p>
                                <p className="text-slate-600 dark:text-slate-300 text-sm">Expertise in luxury {leader.role.toLowerCase()} and international markets.</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section className="py-24 px-4 relative overflow-hidden transition-colors duration-300">
                <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900 transition-colors duration-300" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-5 dark:opacity-20 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-t from-hotel-gold/5 to-transparent pointer-events-none" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-hotel-gold/10 rounded-full blur-[100px] pointer-events-none" />
                <div className="max-w-3xl mx-auto relative z-10">
                    <SectionHeader
                        title="Partner With Us"
                        subtitle="Explore investment opportunities or discuss a potential project."
                        theme="light" // Use light base, lets dark mode overrides handle text
                        accentColor="text-hotel-gold"
                    />
                    <ContactForm />
                </div>
            </section>
        </div>
    );
};

export default HotelHome;
