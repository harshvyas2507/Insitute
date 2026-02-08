import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SectionWrapper from '../components/SectionWrapper';
import CourseCard from '../components/CourseCard';
import AnimatedSection from '../components/AnimatedSection';
import StaggerContainer, { StaggerItem } from '../components/StaggerContainer';
import Button from '../components/Button';
import { coursesData, categories } from '../data/coursesData';

const Courses = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredCourses = selectedCategory === 'All'
        ? coursesData
        : coursesData.filter(course => course.category === selectedCategory);

    // Get unique categories if not provided
    const allCategories = ['All', ...new Set(coursesData.map(c => c.category))];
    const displayCategories = categories && categories.length > 0 ? categories : allCategories;

    return (
        <div className="min-h-screen pt-20">
            {/* Hero Section */}
            <section className="relative bg-slate-950 py-24 md:py-32 overflow-hidden">
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                ></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#ea580c] rounded-full mix-blend-screen filter blur-[100px] opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>

                <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 text-center">
                    <AnimatedSection>
                        <span className="text-[#ea580c] font-bold tracking-widest uppercase text-xs md:text-sm mb-4 block">Academic Programs</span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-8 leading-tight tracking-tight">
                            Build Your Future with <br className="hidden md:block" /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ea580c] to-indigo-400">Industry Skills</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
                            Explore our comprehensive range of industry-leading courses designed to help you achieve your career goals.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Courses Section */}
            <SectionWrapper background="white" className="-mt-16 pt-0 relative z-20">
                <div className="container mx-auto px-4">
                    {/* Category Filter */}
                    <AnimatedSection delay={0.2}>
                        <div className="bg-white p-3 rounded-2xl shadow-xl border border-slate-200/50 mb-16 inline-flex flex-wrap gap-2 justify-center mx-auto relative left-1/2 transform -translate-x-1/2 max-w-full overflow-x-auto backdrop-blur-sm">
                            {displayCategories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 whitespace-nowrap ${selectedCategory === category
                                        ? 'bg-[#ea580c] text-white shadow-lg shadow-orange-500/40'
                                        : 'bg-transparent text-slate-600 hover:bg-slate-50 hover:text-[#ea580c]'
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </AnimatedSection>

                    {/* Course Grid */}
                    {filteredCourses.length > 0 ? (
                        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredCourses.map((course) => (
                                <StaggerItem key={course.id}>
                                    <CourseCard course={course} />
                                </StaggerItem>
                            ))}
                        </StaggerContainer>
                    ) : (
                        <AnimatedSection>
                            <div className="text-center py-20 bg-slate-50 rounded-xl border border-slate-100">
                                <svg className="w-16 h-16 mx-auto text-slate-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <h3 className="text-xl font-bold text-slate-700 mb-2">No programs found</h3>
                                <p className="text-slate-500">Try selecting a different category or view all programs.</p>
                                <Button
                                    variant="outline"
                                    onClick={() => setSelectedCategory('All')}
                                    className="mt-6 border-slate-300 text-slate-700 hover:bg-white"
                                >
                                    View All Programs
                                </Button>
                            </div>
                        </AnimatedSection>
                    )}
                </div>
            </SectionWrapper>

            {/* CTA Section */}
            <SectionWrapper background="slate">
                <div className="text-center">
                    <AnimatedSection>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            Can't Find What You're Looking For?
                        </h2>
                        <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
                            Contact our admissions team to discuss custom training programs tailored to your specific career aspirations.
                        </p>
                        <Link to="/contact">
                            <Button size="lg" className="bg-white text-[#ea580c] hover:bg-blue-50 border-none">
                                Get in Touch
                            </Button>
                        </Link>
                    </AnimatedSection>
                </div>
            </SectionWrapper>
        </div>
    );
};

export default Courses;
