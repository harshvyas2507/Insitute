import React from 'react';
import { motion } from 'framer-motion';

/**
 * AnimatedSection - Professional scroll-triggered animation wrapper
 * Provides subtle fade-in animation when section enters viewport
 */
const AnimatedSection = ({
    children,
    className = '',
    delay = 0,
    ...props
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{
                duration: 0.5,
                delay,
                ease: 'easeOut'
            }}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default AnimatedSection;
