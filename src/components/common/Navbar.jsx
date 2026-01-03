import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight, Building2, HardHat, Key, Sun, Moon } from 'lucide-react';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const location = useLocation();



    useEffect(() => {
        const handleScroll = () => {
            const isLegalPage = ['/privacy', '/terms'].includes(location.pathname);
            if (isLegalPage) {
                setScrolled(true);
            } else {
                setScrolled(window.scrollY > 50);
            }
        };

        // Initial check
        handleScroll();

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [location.pathname]);

    const navLinks = [
        { name: 'Gateway', path: '/', icon: null },
        { name: 'Hotel Dev', path: '/hotel', icon: <Building2 size={18} /> },
        { name: 'Affordable Housing', path: '/housing', icon: <HardHat size={18} /> },
        { name: 'Property Mgmt', path: '/property', icon: <Key size={18} /> },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: 'circOut' }}
                className={clsx(
                    'fixed top-6 left-0 right-0 z-50 transition-all duration-300 mx-4',
                )}
            >
                <div className={clsx(
                    "max-w-7xl mx-auto px-6 h-20 rounded-full flex items-center justify-between shadow-2xl transition-all duration-500",
                    scrolled ? "glass dark:glass-dark" : "bg-transparent border border-transparent"
                )}>
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 font-black text-xl tracking-tighter group">
                        <span className={clsx("transition-colors duration-300", scrolled ? "text-neon-cyan" : "text-white")}>//</span>
                        <span className={clsx("transition-colors duration-300 group-hover:text-neon-violet", scrolled ? "text-slate-900 dark:text-white" : "text-white")}>
                            HIG Companies
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex space-x-8 items-center">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={clsx(
                                    "relative px-4 py-2 rounded-full text-sm font-medium uppercase tracking-wide transition-all overflow-hidden group",
                                    location.pathname === link.path
                                        ? "text-white bg-slate-900/10 dark:bg-white/10"
                                        : scrolled ? "text-slate-800 dark:text-gray-100 hover:text-black dark:hover:text-white" : "text-slate-100 hover:text-white"
                                )}
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    {link.icon && <span className={location.pathname === link.path ? "text-neon-cyan" : "text-slate-400 group-hover:text-neon-cyan transition-colors"}>{link.icon}</span>}
                                    {link.name}
                                </span>
                                {location.pathname === link.path && (
                                    <motion.div
                                        layoutId="nav-pill"
                                        className="absolute inset-0 bg-gradient-to-r from-neon-violet/20 to-neon-cyan/20 dark:from-neon-violet/40 dark:to-neon-cyan/40"
                                        initial={false}
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </Link>
                        ))}

                        <Link to="/partner" className={clsx(
                            "px-6 py-2.5 rounded-full font-bold text-sm transition-all hover:scale-105 active:scale-95 shadow-lg hover:shadow-neon-cyan/50",
                            "bg-gradient-to-r from-neon-violet to-neon-cyan text-white border border-white/20 inline-block"
                        )}>
                            Partner With Us
                        </Link>

                        {/* Theme Toggle */}
                        <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={toggleTheme}
                            className={clsx(
                                "p-2.5 rounded-full transition-colors glass dark:glass-dark hover:bg-white/20",
                                scrolled ? "text-slate-800 dark:text-white" : "text-white bg-white/10"
                            )}
                        >
                            <AnimatePresence mode='wait' initial={false}>
                                <motion.div
                                    key={theme}
                                    initial={{ rotate: -90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: 90, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {theme === 'dark' ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-neon-violet" />}
                                </motion.div>
                            </AnimatePresence>
                        </motion.button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center space-x-4">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={clsx(
                                "p-2 rounded-full backdrop-blur-md transition-colors",
                                scrolled ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white" : "bg-white/20 text-white"
                            )}
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu (Glass Overlay) */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                        animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
                        exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                        className="fixed inset-0 z-40 bg-slate-900/60 flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="w-full max-w-md bg-slate-900/80 border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-neon-violet to-neon-cyan" />

                            <div className="flex flex-col space-y-4">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        onClick={() => setIsOpen(false)}
                                        className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors group"
                                    >
                                        <div className="flex items-center space-x-4">
                                            <div className={clsx(
                                                "p-2 rounded-lg transition-colors",
                                                location.pathname === link.path ? "bg-neon-cyan/20 text-neon-cyan" : "bg-slate-800 text-slate-400 group-hover:text-white"
                                            )}>
                                                {link.icon || <div className="w-5 h-5 bg-current rounded-full opacity-50" />}
                                            </div>
                                            <span className="text-lg font-medium text-white group-hover:text-neon-cyan transition-colors">{link.name}</span>
                                        </div>
                                        <ChevronRight className="text-slate-600 group-hover:text-white" />
                                    </Link>
                                ))}

                                <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
                                    <span className="text-slate-400">Appearance</span>
                                    <button onClick={toggleTheme} className="p-2 bg-slate-800 rounded-full text-white">
                                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
