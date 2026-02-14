import React from 'react';
import { motion } from 'framer-motion';

interface OrganicImageProps {
    src: string;
    alt: string;
    className?: string;
    delay?: number;
}

export const OrganicImage: React.FC<OrganicImageProps> = ({ src, alt, className, delay = 0 }) => {
    return (
        <div className={`relative overflow-hidden ${className ?? ''}`} style={{ borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%' }}>
            <motion.img
                src={src}
                alt={alt}
                className="w-full h-full object-cover"
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, delay, ease: "easeOut" }}
            />
            <div className="absolute inset-0 bg-black/10 pointer-events-none" />
        </div>
    );
};
