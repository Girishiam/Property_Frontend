import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const ProjectCard = ({ title, location, category, image, status }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="group relative overflow-hidden rounded-xl shadow-lg bg-white dark:bg-slate-800 transition-colors duration-300"
        >
            {/* Image Placeholder */}
            <div className="h-64 bg-slate-200 overflow-hidden relative">
                {image ? (
                    <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center text-slate-500">
                        <span>No Image</span>
                    </div>
                )}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />

                {/* Status Badge */}
                {status && (
                    <span className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur text-xs font-bold uppercase tracking-wider rounded-full shadow-sm">
                        {status}
                    </span>
                )}
            </div>

            <div className="p-6">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">{category}</div>
                <h3 className="text-xl font-bold text-deep-slate dark:text-white mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">{title}</h3>
                <div className="flex items-center text-slate-600 dark:text-slate-300 text-sm">
                    <MapPin size={16} className="mr-1" />
                    <span>{location}</span>
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
