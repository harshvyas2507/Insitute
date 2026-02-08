import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';

/**
 * AnimatedCounter - Professional animated number counter
 * Animates from 0 to target value when in viewport
 */
const AnimatedCounter = ({
    value,
    suffix = '',
    prefix = '',
    duration = 2,
    className = ''
}) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, {
        duration: duration * 1000,
        bounce: 0
    });
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        if (isInView) {
            // Parse numeric value from string (e.g., "12.5" from "₹12.5 LPA")
            const numericValue = parseFloat(value.toString().replace(/[^0-9.]/g, ''));
            motionValue.set(numericValue);
        }
    }, [isInView, value, motionValue]);

    useEffect(() => {
        const unsubscribe = springValue.on('change', (latest) => {
            setDisplayValue(latest);
        });
        return unsubscribe;
    }, [springValue]);

    // Format the display value
    const formatValue = (val) => {
        // Check if original value contains decimal
        if (value.toString().includes('.')) {
            return val.toFixed(1);
        }
        return Math.round(val).toLocaleString();
    };

    return (
        <span ref={ref} className={className}>
            {prefix}{formatValue(displayValue)}{suffix}
        </span>
    );
};

export default AnimatedCounter;
