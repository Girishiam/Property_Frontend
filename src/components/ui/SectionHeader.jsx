import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const SectionHeader = ({
    title,
    subtitle,
    align = 'center',
    theme = 'dark', // 'light' or 'dark'
    accentColor = 'text-hotel-gold'
}) => {
    const isCenter = align === 'center';

    return (
        <div className={clsx("mb-16", isCenter ? "text-center" : "text-left")}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className={`text-4xl md:text-5xl font-black mb-6 tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                    {title}
                </h2>
                {subtitle && (
                    <div className={clsx("flex items-center gap-4", isCenter ? "justify-center" : "justify-start")}>
                        <div className={`h-1 w-12 rounded-full ${accentColor}`} />
                        <p className={`text-lg md:text-xl font-medium max-w-2xl ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'}`}>
                            {subtitle}
                        </p>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default SectionHeader;
