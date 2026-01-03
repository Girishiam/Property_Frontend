import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState("Initializing System...");

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    return 100;
                }
                const increment = Math.random() * 10; // Slower increment for better effect
                return Math.min(prev + increment, 100);
            });
        }, 150);

        const statusTimer = setInterval(() => {
            // Dynamic statuses based on progress could go here, but randomized for now
        }, 100);

        // Progress milestones triggers
        if (progress > 20 && progress < 40) setStatus("Loading Assets...");
        if (progress > 50 && progress < 70) setStatus("Connecting to Server...");
        if (progress > 80) setStatus("Finalizing...");
        if (progress >= 100) setStatus("Welcome.");

        return () => {
            clearInterval(timer);
            clearInterval(statusTimer);
        };
    }, []);

    // Better effect handling
    useEffect(() => {
        if (progress >= 100) {
            setTimeout(onComplete, 800);
        }
    }, [progress, onComplete]);


    return (
        <motion.div
            className="fixed inset-0 z-[100] bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center overflow-hidden transition-colors duration-300"
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
        >
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 dark:opacity-20 mix-blend-overlay" />
            <motion.div
                className="absolute w-96 h-96 bg-neon-cyan/10 dark:bg-neon-cyan/20 rounded-full blur-[100px]"
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
            />

            <div className="relative z-10 w-full max-w-sm px-8">
                {/* Logo/Icon Animation */}
                <div className="flex justify-center mb-12">
                    <motion.div
                        className="w-20 h-20 border-4 border-neon-cyan/30 rounded-full flex items-center justify-center relative"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    >
                        <motion.div
                            className="absolute inset-0 border-t-4 border-neon-cyan rounded-full"
                            animate={{ rotate: -360 }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        />
                        <div className="w-10 h-10 bg-gradient-to-br from-neon-violet to-neon-fuchsia rounded-lg rotate-45 animate-pulse" />
                    </motion.div>
                </div>

                {/* Progress Bar */}
                <div className="h-1 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mb-4 relative">
                    <motion.div
                        className="h-full bg-gradient-to-r from-neon-cyan via-neon-violet to-neon-fuchsia"
                        style={{ width: `${progress}%` }}
                        layoutId="progress"
                    />
                    {/* Scanning Glint */}
                    <motion.div
                        className="absolute top-0 bottom-0 w-20 bg-white/50 blur-md transform skew-x-12"
                        animate={{ left: ["-20%", "120%"] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                </div>

                {/* Percentage & Status */}
                <div className="flex justify-between items-end">
                    <motion.p
                        key={status}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-neon-cyan font-mono text-xs uppercase tracking-widest"
                    >
                        {status}
                    </motion.p>
                    <span className="text-slate-900 dark:text-white font-bold font-mono text-xl transition-colors duration-300">
                        {Math.round(progress)}%
                    </span>
                </div>
            </div>

            {/* Matrix-like decorative text */}
            <div className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-10 flex justify-between px-4 pb-4 items-end font-mono text-[10px] text-slate-400 dark:text-neon-cyan transition-colors duration-300">
                <div>
                    SYS_ID: 8092-A<br />
                    LOC: GLOBAL_GATEWAY<br />
                    SEC_LEVEL: ALPHA
                </div>
                <div className="text-right">
                    INIT_SEQ: START<br />
                    RENDER_ENGINE: ACTIVE<br />
                    V.2.0.24
                </div>
            </div>
        </motion.div>
    );
};

export default LoadingScreen;
