'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ImageCarouselProps {
    images: string[];
    alt: string;
    className?: string;
}

/**
 * Image carousel that auto-cycles on hover (Google Labs style)
 */
export function ImageCarousel({ images, alt, className = '' }: ImageCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovering, setIsHovering] = useState(false);

    // Auto-cycle images on hover
    useEffect(() => {
        if (!isHovering || images.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 1500); // Change every 1.5 seconds

        return () => clearInterval(interval);
    }, [isHovering, images.length]);

    // Reset to first image when hover ends
    useEffect(() => {
        if (!isHovering) {
            setCurrentIndex(0);
        }
    }, [isHovering]);

    if (images.length === 0) return null;

    // Helper function to check if string is an emoji or URL
    const isEmoji = (str: string) => {
        // Check if it's a URL (starts with http, https, or /)
        return !str.startsWith('http') && !str.startsWith('/');
    };

    return (
        <div
            className={`relative ${className}`}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
        >
            {/* Image Display */}
            <div className="relative w-full h-full overflow-hidden rounded-lg">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        {isEmoji(images[currentIndex]) ? (
                            // Render emoji as text
                            <span className="text-7xl">{images[currentIndex]}</span>
                        ) : (
                            // Render actual image
                            <img
                                src={images[currentIndex]}
                                alt={`${alt} - Image ${currentIndex + 1}`}
                                className="w-full h-full object-cover"
                            />
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Progress Dots */}
            {images.length > 1 && (
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-1.5 h-1.5 rounded-full transition-all ${index === currentIndex
                                ? 'bg-white w-4'
                                : 'bg-white/50 hover:bg-white/75'
                                }`}
                            aria-label={`Go to image ${index + 1}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
