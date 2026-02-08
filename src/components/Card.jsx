import React from 'react';
import { motion } from 'framer-motion';

const Card = ({
    children,
    className = '',
    hover = false,
    noPadding = false,
    bordered = false,
    onClick,
    ...props
}) => {
    const baseClasses = `bg-white rounded-xl overflow-hidden ${bordered ? 'border border-slate-200' : 'shadow-sm'
        } ${noPadding ? '' : ''
        } ${className}`;

    const hoverVariants = {
        rest: {
            y: 0,
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px -1px rgba(0, 0, 0, 0.05)"
        },
        hover: {
            y: -4,
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.05)",
            transition: { duration: 0.2, ease: "easeOut" }
        }
    };

    if (hover || onClick) {
        return (
            <motion.div
                className={`${baseClasses} cursor-pointer`}
                initial="rest"
                whileHover="hover"
                animate="rest"
                variants={hoverVariants}
                onClick={onClick}
                {...props}
            >
                {children}
            </motion.div>
        );
    }

    return (
        <div className={baseClasses} {...props}>
            {children}
        </div>
    );
};

export default Card;
