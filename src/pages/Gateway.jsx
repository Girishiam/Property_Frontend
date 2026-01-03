import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, HardHat, Key, ArrowRight, CheckCircle, Star, Users, Briefcase } from 'lucide-react';
import GatewayHero from '../assets/images/gateway-hero.png';
import HotelHero from '../assets/images/hotel-hero.png';
import HousingHero from '../assets/images/housing-hero.png';
import PropertyHero from '../assets/images/property-hero.png';
import AboutImage from '../assets/images/about-us.png';
import Client1 from '../assets/images/client-1.png';
import Client2 from '../assets/images/client-2.png';
import Client3 from '../assets/images/client-3.png';
import SectionHeader from '../components/ui/SectionHeader';
import ContactForm from '../components/ui/ContactForm';

const Gateway = () => {
    const [currentTestimonial, setCurrentTestimonial] = React.useState(0);

    const testimonials = [
        { id: 1, name: "Alexander Mitchell", role: "Director of Housing, Metro City", image: Client1, quote: "HIG has set a new standard for public-private partnerships. Their affordable housing developments are not just buildings, but vibrant communities." },
        { id: 2, name: "Sarah Jenkins", role: "VP of Operations, Global Hospitality", image: Client2, quote: "The level of operational excellence HIG brings to the table is unmatched. They turned our underperforming assets into market leaders." },
        { id: 3, name: "David Thorne", role: "Managing Partner, Thorne Capital", image: Client3, quote: "A reliable partner in every sense. Their strategic vision and execution capabilities make them our top choice for real estate investment." }
    ];

    const nextTestimonial = () => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    const prevTestimonial = () => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    const divisions = [
        {
            id: 'hotel',
            title: 'Hotel Development',
            description: 'Luxury hospitality planning and investment opportunities.',
            path: '/hotel',
            icon: <Building2 size={48} />,
            gradient: 'from-hotel-navy to-slate-900',
            accent: 'text-hotel-gold',
            border: 'hover:border-hotel-gold/50'
        },
        {
            id: 'housing',
            title: 'Affordable Housing',
            description: 'Sustainable community development and government partnerships.',
            path: '/housing',
            icon: <HardHat size={48} />,
            gradient: 'from-housing-green to-slate-900',
            accent: 'text-housing-sage',
            border: 'hover:border-housing-sage/50'
        },
        {
            id: 'property',
            title: 'Property Management',
            description: 'Operational excellence and asset optimization services.',
            path: '/property',
            icon: <Key size={48} />,
            gradient: 'from-property-blue to-slate-900',
            accent: 'text-property-silver',
            border: 'hover:border-property-silver/50'
        }
    ];

    return (
        <div className="relative min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300 overflow-hidden">
            {/* Background Image */}
            {/* Hero Section (Collage Background) */}
            <div className="absolute inset-x-0 top-0 min-h-[85vh] z-0 overflow-hidden bg-slate-900">
                {/* Collage Grid */}
                <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 gap-2 opacity-60 dark:opacity-40 scale-105">
                    {/* Large Main Feature (Top Right) - Rounded Rect */}
                    <div className="col-span-12 md:col-span-8 row-span-4 relative overflow-hidden rounded-bl-[100px]">
                        <img src={GatewayHero} className="w-full h-full object-cover animate-pulse-slow" alt="Gateway" />
                    </div>

                    {/* Small Circle (Top Left) */}
                    <div className="hidden md:block col-span-2 row-span-2 relative overflow-hidden rounded-full mt-12 ml-6">
                        <img src={HotelHero} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="Hotel" />
                    </div>

                    {/* Pill Shape (Middle Left) */}
                    <div className="hidden md:block col-span-3 row-span-2 relative overflow-hidden rounded-full rotate-[-6deg] translate-y-8">
                        <img src={HousingHero} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="Housing" />
                    </div>

                    {/* Square with Rounded Corners (Bottom) */}
                    <div className="col-span-6 md:col-span-4 row-span-3 relative overflow-hidden rounded-tr-[80px]">
                        <img src={PropertyHero} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="Property" />
                    </div>
                </div>

                {/* Overlays for depth and readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent" />
                <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
            </div>

            <div className="relative z-10 container mx-auto px-4 min-h-[85vh] flex flex-col justify-start items-center pt-48">

                {/* Hero Text */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16 max-w-5xl relative z-10"
                >
                    <div className="inline-block mb-8 px-6 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md shadow-2xl">
                        <span className="text-white text-sm font-bold tracking-[0.3em] uppercase">The Future of Real Estate</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter drop-shadow-2xl leading-tight">
                        HIG <span className="text-neon-cyan">COMPANIES</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-200 font-light leading-relaxed max-w-3xl mx-auto drop-shadow-lg">
                        Pioneering the next generation of <span className="font-semibold text-white">Responsive Environments</span> and <span className="font-semibold text-white">Sustainable Communities</span>.
                    </p>
                </motion.div>

                {/* Division Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
                    {divisions.map((div, index) => (
                        <motion.div
                            key={div.id}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 + 0.5 }}
                        >
                            <Link to={div.path} className="group block h-full">
                                <div className={`relative h-full bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${div.border} overflow-hidden`}>

                                    {/* Hover Gradient Overlay */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${div.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                                    <div className="relative z-10 flex flex-col h-full">
                                        <div className={`mb-6 p-4 rounded-xl bg-white/5 w-fit ${div.accent} group-hover:scale-110 transition-transform duration-300`}>
                                            {div.icon}
                                        </div>

                                        <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-white transition-colors">
                                            {div.title}
                                        </h2>

                                        <p className="text-slate-400 mb-8 flex-grow group-hover:text-slate-200 transition-colors">
                                            {div.description}
                                        </p>

                                        <div className={`flex items-center text-sm font-semibold uppercase tracking-wider ${div.accent}`}>
                                            <span>Explore Division</span>
                                            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Innovation Section (NEW) */}
                <div className="w-full max-w-7xl mt-32 mb-12">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Innovation Frontiers</h2>
                        <div className="h-1 w-24 bg-gradient-to-r from-neon-cyan to-neon-violet mx-auto rounded-full" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "Smart Ecosystems", desc: "IoT-integrated infrastructure for real-time asset optimization.", color: "border-neon-cyan/50" },
                            { title: "Green Energy", desc: "Net-zero carbon footprint initiatives across all developments.", color: "border-housing-green/50" },
                            { title: "AI Analytics", desc: "Predictive modeling for market trends and investment yield.", color: "border-neon-violet/50" }
                        ].map((item, i) => (
                            <div key={i} className={`glass dark:glass-dark p-8 rounded-2xl border-t-4 ${item.color} hover:scale-105 transition-transform`}>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{item.title}</h3>
                                <p className="text-slate-600 dark:text-slate-300">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Content Container (Outside Hero) */}
            <div className="relative bg-white dark:bg-deep-slate transition-colors duration-300">

                {/* About Us */}
                <section className="py-24 px-4 bg-white dark:bg-slate-900">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <SectionHeader
                                title="Who We Are"
                                subtitle="A legacy of excellence in real estate development and management."
                                align="left"
                                theme="light" // Dynamic based on parent, but SectionHeader handles text color via props or CSS
                                accentColor="text-hotel-gold"
                            />
                            <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed text-lg">
                                HIG Companies represents a synergy of specialized divisions, each a leader in its field. From crafting ultra-luxury hospitality experiences to building sustainable communities and optimizing asset performance, we are united by a singular commitment to quality and integrity.
                            </p>
                            <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed text-lg">
                                With over 30 years of collective experience, our diverse portfolio demonstrates our ability to navigate complex markets and deliver exceptional value to investors, partners, and communities alike.
                            </p>
                            <button className="px-8 py-3 bg-deep-slate dark:bg-white text-white dark:text-deep-slate font-bold rounded-full hover:opacity-90 transition-opacity">
                                Learn More About Us
                            </button>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="absolute inset-0 bg-hotel-gold/10 rounded-2xl transform translate-x-4 translate-y-4" />
                            <img src={AboutImage} alt="HIG Corporate Office" className="relative rounded-2xl shadow-2xl z-10" />
                        </motion.div>
                    </div>
                </section>

                {/* Global Stats (NEW) */}
                <section className="py-20 bg-slate-100 dark:bg-slate-900 relative overflow-hidden transition-colors duration-300">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />
                    <div className="max-w-7xl mx-auto px-4 relative z-10">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                            {[
                                { label: "Assets Under Management", value: "$5.2B+", color: "text-neon-cyan" },
                                { label: "Square Feet Developed", value: "12M+", color: "text-neon-violet" },
                                { label: "Residential Units", value: "8,500", color: "text-neon-fuchsia" },
                                { label: "Hospitality Keys", value: "3,200", color: "text-hotel-gold" }
                            ].map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: i * 0.1 }}
                                >
                                    <div className={`text-4xl md:text-6xl font-black mb-2 ${stat.color} text-glow-cyan drop-shadow-md`}>{stat.value}</div>
                                    <div className="text-slate-600 dark:text-slate-400 font-medium uppercase tracking-widest text-sm">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Why Choose Us */}
                <section className="py-24 px-4 bg-slate-50 dark:bg-slate-800">
                    <div className="max-w-7xl mx-auto">
                        <SectionHeader
                            title="Why Choose HIG"
                            subtitle="Distinct advantages that set us apart in the marketplace."
                            theme="light"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12">
                            {[
                                { icon: <Briefcase />, title: "Industry Expertise", desc: "Decades of specialized experience across multiple real estate sectors." },
                                { icon: <Users />, title: "Client-Centric", desc: "We prioritize long-term relationships built on trust and transparency." },
                                { icon: <CheckCircle />, title: "Proven Track Record", desc: "A consistent history of delivering projects on time and above expectations." },
                                { icon: <Star />, title: "Excellence Driven", desc: "Uncompromising standards in design, construction, and management." }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="glass dark:glass-dark p-8 rounded-2xl relative overflow-hidden group hover:border-neon-cyan/30 transition-all duration-300 border border-transparent"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-deep-slate dark:text-neon-cyan mb-6 group-hover:scale-110 transition-transform relative z-10 shadow-lg">
                                        {item.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 relative z-10 group-hover:text-neon-cyan transition-colors">{item.title}</h3>
                                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed relative z-10">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Visual Legacy Collage (NEW) */}
                <section className="py-24 px-4 bg-slate-100 dark:bg-slate-900 overflow-hidden">
                    <div className="max-w-7xl mx-auto">
                        <SectionHeader
                            title="The Art of Development"
                            subtitle="Where imagination meets structural integrity. A visual journey through our most iconic achievements."
                            theme="light"
                        />

                        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 h-[800px] md:h-[600px]">
                            {/* 1. Large Arch (Gateway) */}
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="md:col-span-4 md:row-span-2 relative group overflow-hidden rounded-t-[10rem] rounded-b-3xl"
                            >
                                <img src={GatewayHero} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Iconic Gateway" />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                                <div className="absolute bottom-6 left-6 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                    <h4 className="font-bold text-xl">Iconic Gateways</h4>
                                    <p className="text-sm text-slate-200">Defining entrances</p>
                                </div>
                            </motion.div>

                            {/* 2. Circle (Hotel) */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="md:col-span-4 md:row-span-1 relative group overflow-hidden rounded-full border-4 border-white dark:border-slate-800 shadow-2xl"
                            >
                                <img src={HotelHero} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Luxury Hotel" />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition-colors">
                                    <span className="text-white font-serif italic text-2xl tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500">Luxury</span>
                                </div>
                            </motion.div>

                            {/* 3. Organic Shape (Housing) */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 }}
                                className="md:col-span-4 md:row-span-2 relative group overflow-hidden rounded-tr-[8rem] rounded-bl-[8rem] rounded-tl-3xl rounded-br-3xl"
                            >
                                <img src={HousingHero} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Community Housing" />
                                <div className="absolute inset-0 bg-gradient-to-t from-housing-green/90 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                                <div className="absolute bottom-8 right-8 text-right text-white">
                                    <h4 className="font-bold text-2xl mb-1">Community</h4>
                                    <div className="h-1 w-12 bg-white ml-auto rounded-full" />
                                </div>
                            </motion.div>

                            {/* 4. Wide Pill (Property) */}
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="md:col-span-4 md:row-span-1 relative group overflow-hidden rounded-full"
                            >
                                <img src={PropertyHero} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Property Mgmt" />
                                <div className="absolute inset-0 bg-property-blue/20 group-hover:bg-property-blue/40 transition-colors mix-blend-multiply" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0">
                                        <span className="text-white font-bold uppercase tracking-widest text-xs">Management</span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Our Clients (Marquee) */}
                <section className="py-16 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 overflow-hidden relative">
                    <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white dark:from-slate-900 to-transparent z-10 pointer-events-none" />
                    <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white dark:from-slate-900 to-transparent z-10 pointer-events-none" />

                    <div className="max-w-7xl mx-auto text-center mb-8">
                        <p className="text-sm font-bold uppercase tracking-widest text-slate-400">Trusted by industry leaders</p>
                    </div>

                    <div className="flex overflow-hidden group">
                        <motion.div
                            className="flex space-x-16 items-center flex-nowrap"
                            animate={{ x: [0, -1000] }}
                            transition={{
                                repeat: Infinity,
                                ease: "linear",
                                duration: 30,
                            }}
                            whileHover={{ animationPlayState: 'paused' }}
                            style={{ width: "max-content" }}
                        >
                            {/* Duplicate lists for seamless loop */}
                            {[...Array(3)].map((_, i) => (
                                <div key={i} className="flex space-x-16 items-center">
                                    {['City Of New York', 'Hilton Worldwide', 'Marriott International', 'Greystar', 'HUD.gov', 'Blackstone', 'Related Companies'].map((client, idx) => (
                                        <span key={idx} className="text-xl md:text-3xl font-black text-slate-500 dark:text-slate-400 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-neon-cyan hover:to-neon-violet hover:text-glow transition-all cursor-default whitespace-nowrap">
                                            {client}
                                        </span>
                                    ))}
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Testimonials (Carousel) */}
                <section className="py-24 px-4 bg-slate-50 dark:bg-slate-900 overflow-hidden relative">
                    {/* Background decor */}
                    <div className="absolute top-1/2 left-0 w-64 h-64 bg-neon-cyan/10 rounded-full blur-[100px]" />
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-neon-violet/10 rounded-full blur-[100px]" />

                    <div className="max-w-4xl mx-auto relative z-10">
                        <SectionHeader title="What Our Partners Say" theme="light" />

                        <div className="relative mt-12 glass dark:glass-dark rounded-2xl p-8 md:p-12 shadow-2xl border border-white/20">

                            <motion.div
                                key={currentTestimonial}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.5 }}
                                className="flex flex-col md:flex-row items-center gap-8"
                            >
                                <div className="relative">
                                    <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-full blur opacity-50" />
                                    <img
                                        src={testimonials[currentTestimonial].image}
                                        alt={testimonials[currentTestimonial].name}
                                        className="relative w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-white/50 dark:border-white/10 shadow-lg"
                                    />
                                </div>
                                <div className="text-center md:text-left flex-1">
                                    <p className="text-lg md:text-2xl text-slate-700 dark:text-slate-200 italic mb-6 font-light leading-relaxed">"{testimonials[currentTestimonial].quote}"</p>
                                    <h4 className="font-bold text-deep-slate dark:text-white text-xl">{testimonials[currentTestimonial].name}</h4>
                                    <p className="text-neon-cyan text-sm font-bold uppercase tracking-wider">{testimonials[currentTestimonial].role}</p>
                                </div>
                            </motion.div>

                            {/* Controls */}
                            <div className="flex justify-center md:justify-end gap-4 mt-8">
                                <button onClick={prevTestimonial} className="p-3 rounded-full bg-white/50 dark:bg-slate-800/50 hover:bg-neon-cyan hover:text-white transition-all text-slate-900 dark:text-white backdrop-blur-sm">←</button>
                                <button onClick={nextTestimonial} className="p-3 rounded-full bg-white/50 dark:bg-slate-800/50 hover:bg-neon-cyan hover:text-white transition-all text-slate-900 dark:text-white backdrop-blur-sm">→</button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contact Us */}
                <section className="py-24 px-4 relative overflow-hidden transition-colors duration-300">
                    <div className="absolute inset-0 bg-slate-50 dark:bg-deep-slate transition-colors duration-300" />
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-10 dark:opacity-20 mix-blend-overlay" />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/90 dark:to-slate-900/90" />
                    <div className="max-w-3xl mx-auto relative z-10">
                        <SectionHeader
                            title="Get in Touch"
                            subtitle="Ready to discuss your next project? We're here to help."
                            theme="light" // Will be auto-handled by header logic + dark override
                        />
                        <ContactForm />
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Gateway;
