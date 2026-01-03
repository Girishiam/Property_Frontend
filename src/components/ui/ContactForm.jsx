import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Send, AlertCircle, User, Mail, MessageSquare } from 'lucide-react';
import clsx from 'clsx';

const ContactForm = ({ accentColor = 'bg-hotel-navy text-white', buttonColor = 'bg-hotel-gold text-hotel-navy' }) => {
    const [formState, setFormState] = useState('idle'); // idle, submitting, success, error
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormState('submitting');

        // Simulate API call
        setTimeout(() => {
            setFormState('success');
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setFormState('idle'), 3000);
        }, 1500);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="w-full max-w-lg mx-auto bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-2xl shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none" />

            <AnimatePresence mode='wait'>
                {formState === 'success' ? (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex flex-col items-center justify-center py-12 text-center"
                    >
                        <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mb-4 shadow-inner">
                            <Check size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                        <p className="text-slate-300">We'll get back to you shortly.</p>
                    </motion.div>
                ) : (
                    <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                        className="space-y-6 relative z-10"
                    >
                        {/* Name Input */}
                        <div className="relative group">
                            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400 group-focus-within:text-slate-800 dark:group-focus-within:text-white transition-colors">
                                <User size={20} />
                            </div>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                placeholder="Your Name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full pl-10 pr-4 py-3 bg-white/5 dark:bg-slate-900/50 border border-slate-200/20 dark:border-slate-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/10 dark:focus:ring-white/20 transition-all text-slate-900 dark:text-white placeholder-slate-400/70 focus:bg-white/10 dark:focus:bg-slate-800/80 backdrop-blur-sm"
                            />
                        </div>

                        {/* Email Input */}
                        <div className="relative group">
                            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400 group-focus-within:text-slate-800 dark:group-focus-within:text-white transition-colors">
                                <Mail size={20} />
                            </div>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full pl-10 pr-4 py-3 bg-white/5 dark:bg-slate-900/50 border border-slate-200/20 dark:border-slate-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/10 dark:focus:ring-white/20 transition-all text-slate-900 dark:text-white placeholder-slate-400/70 focus:bg-white/10 dark:focus:bg-slate-800/80 backdrop-blur-sm"
                            />
                        </div>

                        {/* Message Input */}
                        <div className="relative group">
                            <div className="absolute left-3 top-4 text-slate-500 dark:text-slate-400 group-focus-within:text-slate-800 dark:group-focus-within:text-white transition-colors">
                                <MessageSquare size={20} />
                            </div>
                            <textarea
                                id="message"
                                name="message"
                                rows="4"
                                required
                                placeholder="How can we help you?"
                                value={formData.message}
                                onChange={handleChange}
                                className="w-full pl-10 pr-4 py-3 bg-white/5 dark:bg-slate-900/50 border border-slate-200/20 dark:border-slate-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/20 transition-all text-slate-900 dark:text-white placeholder-slate-400/70 resize-none focus:bg-white/10 dark:focus:bg-slate-800/80 backdrop-blur-sm"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={formState === 'submitting'}
                            className={clsx(
                                "w-full py-3 px-6 rounded-lg font-bold flex items-center justify-center space-x-2 transition-all hover:scale-[1.02] active:scale-95 shadow-lg backdrop-blur-md",
                                buttonColor,
                                formState === 'submitting' ? "opacity-75 cursor-not-allowed" : "hover:shadow-glow"
                            )}
                        >
                            {formState === 'submitting' ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    <span>Send Message</span>
                                    <Send size={18} />
                                </>
                            )}
                        </button>
                    </motion.form>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ContactForm;
