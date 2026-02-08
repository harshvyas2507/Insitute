import React from 'react';
import Card from './Card';

const TestimonialCard = ({ testimonial }) => {
    // Determine if this is an alumni story or a regular testimonial
    const isAlumni = testimonial.company || testimonial.currentPosition;
    const designation = isAlumni
        ? `${testimonial.currentPosition || testimonial.role}, ${testimonial.company}`
        : testimonial.course;

    return (
        <Card className="h-full border-0 shadow-2xl overflow-hidden group bg-white rounded-2xl relative">
            {/* Media Background Section */}
            <div className="relative h-96 overflow-hidden">
                {testimonial.video ? (
                    <video
                        src={testimonial.video}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                    />
                ) : (
                    <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                    />
                )}

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-300"></div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10 flex flex-col justify-end h-full">

                    {/* Quote Icon */}
                    <div className="mb-auto pt-4 opacity-50">
                        <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                        </svg>
                    </div>

                    <div className="mb-6">
                        <p className="text-base md:text-lg text-slate-100 font-light italic leading-relaxed line-clamp-4">
                            "{testimonial.quote || testimonial.testimonial || testimonial.feedback}"
                        </p>
                    </div>

                    <div className="flex items-center gap-4 border-t border-white/20 pt-4">
                        <div className="w-12 h-12 rounded-full border-2 border-[#ea580c] p-0.5">
                            <img
                                src={testimonial.image}
                                alt={testimonial.name}
                                className="w-full h-full object-cover rounded-full"
                            />
                        </div>
                        <div>
                            <h4 className="font-bold text-white text-lg leading-tight">{testimonial.name}</h4>
                            <p className="text-xs text-[#ea580c] font-bold uppercase tracking-wider mt-1">{designation}</p>
                        </div>

                        {/* LinkedIn Icon */}
                        {testimonial.linkedin && (
                            <a
                                href={testimonial.linkedin}
                                target="_blank"
                                rel="noreferrer"
                                className="ml-auto flex items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-[#0077b5] hover:text-white text-white/70 transition-all backdrop-blur-sm"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                </svg>
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default TestimonialCard;
