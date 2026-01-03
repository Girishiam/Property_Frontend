import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="relative bg-slate-900 text-white pt-24 pb-12 overflow-hidden border-t border-white/5">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay pointer-events-none" />
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-violet/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-12 border-b border-white/10 pb-12">

                    {/* Brand */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-violet blur-[2px] opacity-80" />
                            <h3 className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">HIG</h3>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                            A diversified ecosystem of specialized service divisions committed to excellence in hotel development, affordable housing, and property management.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold mb-6 text-white tracking-wider text-sm uppercase">Divisions</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><Link to="/hotel" className="hover:text-neon-cyan transition-colors group block">Hotel Development</Link></li>
                            <li><Link to="/housing" className="hover:text-housing-green transition-colors group block">Affordable Housing</Link></li>
                            <li><Link to="/property" className="hover:text-property-blue transition-colors group block">Property Management</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="font-bold mb-6 text-white tracking-wider text-sm uppercase">Company</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="font-bold mb-6 text-white tracking-wider text-sm uppercase">Legal</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="md:col-span-1">
                        <h4 className="font-bold mb-6 text-white tracking-wider text-sm uppercase">Contact</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li className="flex items-start space-x-3 group">
                                <MapPin size={18} className="text-neon-cyan group-hover:text-white transition-colors mt-0.5" />
                                <span className="group-hover:text-slate-200 transition-colors">1234 Skyline Blvd, Suite 100<br />Metropolis, NY 10012</span>
                            </li>
                            <li className="flex items-center space-x-3 group">
                                <Phone size={18} className="text-neon-cyan group-hover:text-white transition-colors" />
                                <span className="group-hover:text-slate-200 transition-colors">+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center space-x-3 group">
                                <Mail size={18} className="text-neon-cyan group-hover:text-white transition-colors" />
                                <span className="group-hover:text-slate-200 transition-colors">info@higcompanies.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-600">
                    <p>&copy; {new Date().getFullYear()} HIG Companies. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-neon-cyan transition-colors"><Linkedin size={20} /></a>
                        <a href="#" className="hover:text-neon-cyan transition-colors"><Twitter size={20} /></a>
                        <a href="#" className="hover:text-neon-cyan transition-colors"><Facebook size={20} /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
