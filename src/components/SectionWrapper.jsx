import React from 'react';

const SectionWrapper = ({
    children,
    className = '',
    background = 'white',
    id = '',
    noPadding = false
}) => {
    const backgrounds = {
        white: 'bg-slate-50', // Softer off-white
        gray: 'bg-slate-100',  // Light gray for contrast
        slate: 'bg-slate-900 text-white',
        primary: 'bg-orange-600 text-white',
        gradient: 'bg-gradient-to-br from-orange-50 via-slate-50 to-orange-50',
        'gradient-dark': 'bg-gradient-to-br from-slate-900 via-orange-900/20 to-slate-900 text-white',
    };

    const textureOverlay = (
        <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply"
            style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}
        ></div>
    );

    const textureOverlayDark = (
        <div
            className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-overlay"
            style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`
            }}
        ></div>
    );

    return (
        <section
            id={id}
            className={`relative ${backgrounds[background]} ${noPadding ? '' : 'py-16 md:py-24 lg:py-32'
                } ${className} overflow-hidden`}
        >
            {/* Textures based on background brightness */}
            {(background === 'white' || background === 'gray' || background === 'gradient') && textureOverlay}
            {(background === 'slate' || background === 'primary' || background === 'gradient-dark') && textureOverlayDark}

            <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-20 relative z-10 w-full max-w-full">
                {children}
            </div>

            {/* Additional decorative grid for slate backgrounds */}
            {
                background === 'slate' && (
                    <div
                        className="absolute inset-0 opacity-10 pointer-events-none"
                        style={{
                            backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
                            backgroundSize: '40px 40px'
                        }}
                    ></div>
                )
            }
        </section >
    );
};

export default SectionWrapper;
