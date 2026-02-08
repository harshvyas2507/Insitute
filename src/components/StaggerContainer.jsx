import React from 'react';
import { motion } from 'framer-motion';

/**
 * StaggerContainer - Professional staggered animation container
 * Animates children with a subtle delay between each
 */
const StaggerContainer = ({
    children,
    className = '',
    staggerDelay = 0.1,
    ...props
}) => {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: staggerDelay,
                delayChildren: 0.1,
            },
        },
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
};

/**
 * StaggerItem - Child component for StaggerContainer
 * Provides individual item animation
 */
export const StaggerItem = ({ children, className = '' }) => {
    const item = {
        hidden: { opacity: 0, y: 20 },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.4,
                ease: 'easeOut',
            },
        },
    };

    return (
        <motion.div variants={item} className={className}>
            {children}
        </motion.div>
    );
};

export default StaggerContainer;
