import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import TestimonialCard from '../components/TestimonialCard';
import { testimonialsData } from '../data/testimonialsData';

const Testimonials = () => {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="bg-slate-950 py-16 md:py-24 relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                ></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#ea580c] rounded-full mix-blend-screen filter blur-[100px] opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Student <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">Success Stories</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                            Hear from our students who have transformed their careers and achieved their goals with TechVision Institute
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <SectionWrapper background="white">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                    <div className="text-center">
                        <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-2">
                            4.9/5
                        </div>
                        <div className="text-gray-600">Average Rating</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-2">
                            10,000+
                        </div>
                        <div className="text-gray-600">Happy Students</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-2">
                            95%
                        </div>
                        <div className="text-gray-600">Success Rate</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-2">
                            500+
                        </div>
                        <div className="text-gray-600">Companies Hiring</div>
                    </div>
                </div>
            </SectionWrapper>

            {/* Testimonials Grid */}
            <SectionWrapper background="gray">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        What Our Students Say
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Real feedback from real students who have completed our courses
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {testimonialsData.map((testimonial) => (
                        <TestimonialCard key={testimonial.id} testimonial={testimonial} />
                    ))}
                </div>
            </SectionWrapper>

            {/* Video Testimonials Section */}
            <SectionWrapper background="white">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Video Testimonials
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Watch our students share their success stories
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {[1, 2, 3].map((index) => (
                        <div key={index} className="bg-gray-100 rounded-xl overflow-hidden aspect-video flex items-center justify-center group hover:bg-gray-200 transition-colors cursor-pointer">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-orange-700 transition-colors">
                                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                </div>
                                <p className="text-gray-600 font-medium">Student Success Story #{index}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            {/* CTA Section */}
            <SectionWrapper background="gradient">
                <div className="bg-gradient-to-r from-orange-600 to-amber-600 rounded-2xl p-8 md:p-12 text-center text-white">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Ready to Write Your Success Story?
                    </h2>
                    <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-lg">
                        Join our community of successful students and start your transformation today
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="/courses"
                            className="inline-block px-8 py-4 bg-white text-orange-600 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl"
                        >
                            Browse Courses
                        </a>
                        <a
                            href="/contact"
                            className="inline-block px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-all duration-200"
                        >
                            Get Started
                        </a>
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
};

export default Testimonials;
