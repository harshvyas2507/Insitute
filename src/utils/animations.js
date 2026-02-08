/**
 * Professional Animation Utilities
 * Subtle, enterprise-grade animations using Framer Motion
 */

export const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, ease: 'easeOut' },
};

export const fadeIn = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.3, ease: 'easeOut' },
};

export const scaleIn = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.3, ease: 'easeOut' },
};

export const slideInLeft = {
    initial: { opacity: 0, x: -30 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.4, ease: 'easeOut' },
};

export const slideInRight = {
    initial: { opacity: 0, x: 30 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.4, ease: 'easeOut' },
};

// Stagger children animation
export const staggerContainer = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1,
        },
    },
};

// Card hover animation
export const cardHover = {
    rest: { scale: 1, y: 0 },
    hover: {
        scale: 1.02,
        y: -4,
        transition: { duration: 0.25, ease: 'easeOut' },
    },
};

// Button hover animation
export const buttonHover = {
    rest: { scale: 1 },
    hover: {
        scale: 1.03,
        transition: { duration: 0.2, ease: 'easeOut' },
    },
    tap: { scale: 0.98 },
};

// Counter animation for stats
export const counterAnimation = (target, duration = 2) => ({
    initial: { value: 0 },
    animate: { value: target },
    transition: { duration, ease: 'easeOut' },
});

// Viewport animation (for scroll-triggered animations)
export const viewportAnimation = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-50px' },
    transition: { duration: 0.5, ease: 'easeOut' },
};

// Stagger viewport animation
export const staggerViewport = {
    initial: {},
    whileInView: 'animate',
    viewport: { once: true, margin: '-50px' },
    variants: {
        animate: {
            transition: {
                staggerChildren: 0.1,
            },
        },
    },
};
