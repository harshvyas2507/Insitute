import React from 'react';
import { Link } from 'react-router-dom';
import SectionWrapper from '../components/SectionWrapper';
import Button from '../components/Button';
import Card from '../components/Card';
import CourseCard from '../components/CourseCard';
import TestimonialCard from '../components/TestimonialCard';
import AnimatedSection from '../components/AnimatedSection';
import StaggerContainer, { StaggerItem } from '../components/StaggerContainer';
import AnimatedCounter from '../components/AnimatedCounter';
import { coursesData } from '../data/coursesData';
import { instituteInfo, alumniSuccess, placementStats } from '../data/instituteData';

const Home = () => {
    const featuredCourses = coursesData.slice(0, 3);
    const alumniStories = alumniSuccess ? alumniSuccess.slice(0, 3).map(story => ({
        ...story,
        role: story.currentPosition,
        quote: story.testimonial
    })) : [];

    return (
        <div className="overflow-x-hidden w-full relative">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center bg-slate-950 overflow-hidden pt-28 pb-16 md:pt-40 md:pb-24">
                {/* Texture Overlay for Hero */}
                <div
                    className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                ></div>

                {/* Background Blobs */}
                <div className="absolute top-0 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#ea580c] rounded-full mix-blend-screen filter blur-[80px] md:blur-[120px] opacity-20 transform translate-x-1/2 -translate-y-1/2 animate-blob"></div>
                <div className="absolute bottom-0 left-0 w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-orange-600 rounded-full mix-blend-screen filter blur-[60px] md:blur-[100px] opacity-15 transform -translate-x-1/3 translate-y-1/4 animate-blob animation-delay-2000"></div>

                <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-20 relative z-10 w-full">
                    <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
                        <div className="lg:w-1/2 text-center lg:text-left w-full">
                            <AnimatedSection>
                                <span className="inline-block px-3 py-1.5 md:px-4 md:py-2 bg-slate-800 text-[#ea580c] rounded-full text-xs md:text-sm font-semibold mb-6 md:mb-8 border border-slate-700 shadow-lg backdrop-blur-sm">
                                    {instituteInfo.tagline}
                                </span>
                                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 md:mb-8 leading-[1.1] tracking-tight drop-shadow-sm break-words">
                                    Shaping <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ea580c] to-orange-400">Future</span> <br className="hidden sm:block" />
                                    Leaders
                                </h1>
                                <p className="text-base sm:text-lg md:text-xl text-slate-300 mb-8 md:mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                                    Join a premier institution dedicated to academic excellence, industry-aligned skill development, and holistic career growth.
                                </p>
                                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                                    <Link to="/courses" className="w-full sm:w-auto">
                                        <Button size="lg" className="w-full bg-[#ea580c] hover:bg-[#c2410c] border-none shadow-xl shadow-orange-950/40 px-6 md:px-8 py-3.5 md:py-4 text-base md:text-lg">
                                            Explore Programs
                                        </Button>
                                    </Link>
                                    <Link to="/contact" className="w-full sm:w-auto">
                                        <Button variant="outline" size="lg" className="w-full border-slate-600 text-white hover:bg-slate-800 hover:border-slate-500 px-6 md:px-8 py-3.5 md:py-4 text-base md:text-lg">
                                            Book Counseling
                                        </Button>
                                    </Link>
                                </div>
                                <div className="mt-10 md:mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-4 md:gap-8 text-slate-400 text-xs md:text-sm font-medium">
                                    <div className="flex items-center gap-2 bg-slate-800/50 px-3 py-2 rounded-lg border border-slate-700/50 backdrop-blur-sm">
                                        <svg className="w-4 h-4 md:w-5 md:h-5 text-[#ea580c]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                        <span>Industry Recognized</span>
                                    </div>
                                    <div className="flex items-center gap-2 bg-slate-800/50 px-3 py-2 rounded-lg border border-slate-700/50 backdrop-blur-sm">
                                        <svg className="w-4 h-4 md:w-5 md:h-5 text-[#ea580c]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                        <span>100% Placement Support</span>
                                    </div>
                                </div>
                            </AnimatedSection>
                        </div>

                        <div className="lg:w-1/2 relative mt-10 lg:mt-0 w-full px-4 lg:px-0">
                            <AnimatedSection delay={0.2}>
                                <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-2xl group mx-auto max-w-sm sm:max-w-lg lg:max-w-full">
                                    <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                                    <img
                                        src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
                                        alt="Students collaborating"
                                        className="w-full h-full object-cover aspect-[4/3] transform scale-100 hover:scale-105 transition-transform duration-700"
                                    />


                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Stats Section */}
            <SectionWrapper background="white" className="relative z-20">
                <AnimatedSection>
                    <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20 px-2">
                        <span className="text-[#ea580c] font-bold tracking-widest uppercase text-xs md:text-sm mb-3 block">Our Vision</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 md:mb-6 leading-tight">Redefining Education for the Modern Era</h2>
                        <p className="text-lg md:text-xl text-slate-600 font-light leading-relaxed">
                            {instituteInfo.vision.content}
                        </p>
                    </div>
                </AnimatedSection>

                <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
                    {placementStats.highlights.map((stat, index) => (
                        <StaggerItem key={index}>
                            <Card className="p-6 md:p-10 text-center border border-slate-200/50 hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 h-full group bg-white rounded-3xl relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-1 bg-[#ea580c] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-2 flex justify-center items-center group-hover:text-[#ea580c] transition-colors">
                                    <AnimatedCounter value={stat.metric} />
                                    <span className="text-xl md:text-2xl ml-1 text-slate-400 group-hover:text-[#ea580c]/60">{stat.metric.includes('+') ? '+' : stat.metric.includes('%') ? '%' : ''}</span>
                                </h3>
                                <p className="text-slate-500 font-semibold uppercase tracking-wider text-xs md:text-sm mt-2 md:mt-4">{stat.label}</p>
                            </Card>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </SectionWrapper>

            {/* Programs Section */}
            <SectionWrapper background="gray">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 gap-6 md:gap-0">
                    <div className="max-w-2xl text-center md:text-left">
                        <span className="text-[#ea580c] font-bold tracking-widest uppercase text-xs md:text-sm mb-3 block">Academic Programs</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Industry-Focused Curriculum</h2>
                        <p className="text-slate-600 text-base md:text-lg max-w-xl font-light mx-auto md:mx-0">
                            Our courses are designed in collaboration with industry experts to ensure you learn skills that matter immediately.
                        </p>
                    </div>
                    <Link to="/courses" className="hidden md:block">
                        <Button variant="outline" size="lg" className="border-slate-300 text-slate-700 hover:bg-white hover:text-[#ea580c] px-8">
                            View All Programs
                        </Button>
                    </Link>
                </div>

                <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    {featuredCourses.map((course) => (
                        <StaggerItem key={course.id}>
                            <CourseCard course={course} />
                        </StaggerItem>
                    ))}
                </StaggerContainer>

                <div className="mt-12 text-center md:hidden">
                    <Link to="/courses" className="block w-full">
                        <Button variant="outline" size="lg" className="w-full border-slate-300 text-slate-700 hover:bg-white px-6 py-4">
                            View All Programs
                        </Button>
                    </Link>
                </div>
            </SectionWrapper>

            {/* Why Choose Us / Features */}
            <SectionWrapper background="slate" className="text-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div>
                        <AnimatedSection>
                            <span className="text-[#ea580c] font-bold tracking-widest uppercase text-xs bg-white/10 px-4 py-1.5 rounded-full mb-6 inline-block backdrop-blur-sm border border-white/5">Why Choose TechVision Ahmedabad</span>
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 md:mb-8 leading-tight">Building Careers, Not Just Degrees</h2>
                            <p className="text-slate-300 text-lg md:text-xl mb-8 md:mb-10 leading-relaxed font-light pr-0 md:pr-8">
                                We go beyond traditional education to provide a learning environment that fosters innovation, critical thinking, and professional growth.
                            </p>

                            <div className="space-y-6 md:space-y-8">
                                {[
                                    { title: 'Expert Faculty', desc: 'Learn from industry veterans and academic scholars with decades of experience.' },
                                    { title: 'Practical Learning', desc: '70% practical, hands-on training methodology with live projects.' },
                                    { title: 'Career Support', desc: 'Dedicated placement cell with 500+ hiring partners and resume building.' }
                                ].map((item, idx) => (
                                    <div key={idx} className="flex gap-4 md:gap-6 group hover:bg-white/10 p-4 md:p-5 -mx-4 rounded-2xl transition-all duration-300 border border-transparent hover:border-white/10">
                                        <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 text-[#ea580c] group-hover:scale-110 group-hover:bg-[#ea580c] group-hover:text-white transition-all duration-500 shadow-xl backdrop-blur-md border border-white/10">
                                            <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                        </div>
                                        <div>
                                            <h4 className="text-lg md:text-xl font-bold text-white mb-1 md:mb-2">{item.title}</h4>
                                            <p className="text-slate-400 text-sm md:text-base leading-relaxed font-light group-hover:text-slate-300 transition-colors">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </AnimatedSection>
                    </div>
                    <div className="relative mt-8 lg:mt-0">
                        <div className="absolute top-0 right-0 w-64 md:w-80 h-64 md:h-80 bg-orange-500 rounded-full mix-blend-screen filter blur-[80px] md:blur-[100px] opacity-30 animate-pulse"></div>
                        <div className="absolute bottom-0 left-0 w-64 md:w-80 h-64 md:h-80 bg-amber-600 rounded-full mix-blend-screen filter blur-[80px] md:blur-[100px] opacity-20 animate-pulse delay-1000"></div>

                        <AnimatedSection delay={0.2}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 relative z-10">
                                <img src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="TechVision Campus" className="rounded-2xl translate-y-8 md:translate-y-12 shadow-2xl hover:translate-y-6 md:hover:translate-y-8 transition-transform duration-700 border border-slate-700/50" />
                                <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Classroom" className="rounded-2xl shadow-2xl hover:-translate-y-3 md:hover:-translate-y-4 transition-transform duration-700 border border-slate-700/50" />
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </SectionWrapper>

            {/* Alumni Success Stories */}
            <SectionWrapper background="white">
                <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
                    <span className="text-[#ea580c] font-bold tracking-widest uppercase text-xs md:text-sm mb-3 block">Success Stories</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 md:mb-6">Our Alumni Work at Top Companies</h2>
                    <p className="text-lg md:text-xl text-slate-600 font-light">
                        Join a network of successful professionals making an impact globally.
                    </p>
                </div>

                <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 mb-12 md:mb-16">
                    {alumniStories && alumniStories.length > 0 ? (
                        alumniStories.map((story) => (
                            <StaggerItem key={story.id}>
                                <TestimonialCard testimonial={story} />
                            </StaggerItem>
                        ))
                    ) : (
                        <p className="text-center w-full text-slate-500">No stories available.</p>
                    )}
                </StaggerContainer>

                <div className="mt-12 md:mt-20 pt-8 md:pt-12 border-t border-slate-100">
                    <p className="text-center text-slate-400 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-8 md:mb-10">Trusted By Industry Leaders</p>
                    <div className="flex flex-wrap justify-center items-center gap-8 md:gap-20 opacity-40 hover:opacity-100 transition-all duration-700 px-4">
                        {['Google', 'Microsoft', 'Amazon', 'Deloitte', 'IBM'].map((company) => (
                            <span key={company} className="text-xl md:text-3xl font-bold text-slate-800 hover:text-[#ea580c] transition-colors cursor-default select-none">{company}</span>
                        ))}
                    </div>
                </div>
            </SectionWrapper>

            {/* CTA Section */}
            <section className="py-24 md:py-36 bg-[#ea580c] text-white relative overflow-hidden">
                {/* Texture overlay for CTA */}
                <div
                    className="absolute inset-0 opacity-[0.08] pointer-events-none mix-blend-overlay"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                    }}
                ></div>

                {/* Decorative blobs for CTA */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2"></div>

                <div className="container mx-auto px-6 relative z-10 text-center">
                    <AnimatedSection>
                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 md:mb-10 tracking-tight leading-[1.1]">Join the Next Generation of <br className="hidden md:block" /> Industry Leaders</h2>
                        <p className="text-orange-100/80 text-lg md:text-2xl mb-12 md:mb-16 max-w-4xl mx-auto font-light leading-relaxed">
                            The admission process for the upcoming academic session has begun. Secure your spot today and transform your future with TechVision Institute.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-8">
                            <Link to="/contact" className="w-full sm:w-auto">
                                <Button size="lg" className="bg-white text-[#ea580c] hover:bg-slate-50 border-none w-full sm:w-auto shadow-2xl hover:scale-105 transition-all px-10 md:px-12 py-5 md:py-6 text-xl font-bold rounded-2xl">
                                    Apply Now
                                </Button>
                            </Link>
                            <Link to="/courses" className="w-full sm:w-auto">
                                <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 w-full sm:w-auto px-10 md:px-12 py-5 md:py-6 text-xl font-medium rounded-2xl backdrop-blur-sm">
                                    Explore Courses
                                </Button>
                            </Link>
                        </div>
                    </AnimatedSection>
                </div>
            </section>
        </div>
    );
};

export default Home;
