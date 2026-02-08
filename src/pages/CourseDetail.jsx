import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import SectionWrapper from '../components/SectionWrapper';
import Card from '../components/Card';
import Button from '../components/Button';
import { getCourseBySlug } from '../data/coursesData';

const CourseDetail = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const course = getCourseBySlug(slug);

    if (!course) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Course Not Found</h1>
                    <p className="text-gray-600 mb-8">The course you're looking for doesn't exist.</p>
                    <Link to="/courses">
                        <Button>Back to Courses</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="bg-slate-950 py-16 md:py-20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                ></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#ea580c] rounded-full mix-blend-screen filter blur-[100px] opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
                    <div className="max-w-4xl mx-auto">
                        {/* Breadcrumb */}
                        <div className="flex items-center space-x-2 text-sm text-gray-400 mb-6">
                            <Link to="/" className="hover:text-orange-600">Home</Link>
                            <span>/</span>
                            <Link to="/courses" className="hover:text-orange-600">Courses</Link>
                            <span>/</span>
                            <span className="text-white">{course.title}</span>
                        </div>

                        {/* Category Badge */}
                        <div className="mb-4">
                            <span className="inline-block px-4 py-2 bg-orange-600 text-white text-sm font-semibold rounded-full shadow-lg shadow-orange-900/20">
                                {course.category}
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight tracking-tight">
                            {course.title}
                        </h1>

                        {/* Meta Info */}
                        <div className="flex flex-wrap gap-6 text-gray-300 mb-8">
                            <div className="flex items-center space-x-2">
                                <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>{course.duration}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                                <span>{course.level}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                                <span>{course.students}+ Students</span>
                            </div>
                        </div>

                        {/* Price & CTA */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                            <div className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                                {course.price}
                            </div>
                            <Link to="/contact">
                                <Button size="lg">
                                    Enroll Now
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Course Overview */}
            <SectionWrapper background="white">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Course Overview</h2>
                    <p className="text-gray-700 text-lg leading-relaxed">
                        {course.overview}
                    </p>
                </div>
            </SectionWrapper>

            {/* Skills Covered */}
            <SectionWrapper background="gray">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">What You'll Learn</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {course.skills.map((skill, index) => (
                            <Card key={index} className="bg-white">
                                <div className="p-4 flex items-start space-x-3">
                                    <div className="flex-shrink-0 mt-1">
                                        <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <span className="text-gray-700 font-medium">{skill}</span>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </SectionWrapper>

            {/* Career Opportunities */}
            <SectionWrapper background="white">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Career Opportunities</h2>
                    <p className="text-gray-700 mb-6 text-lg">
                        Upon completing this course, you'll be qualified for the following roles:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {course.careerOpportunities.map((opportunity, index) => (
                            <Card key={index} hover className="bg-gradient-to-br from-orange-50 to-indigo-50">
                                <div className="p-6 flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <span className="text-gray-900 font-semibold text-lg">{opportunity}</span>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </SectionWrapper>

            {/* Certification */}
            <SectionWrapper background="gradient">
                <div className="max-w-4xl mx-auto">
                    <Card className="bg-white">
                        <div className="p-8 md:p-12">
                            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                                <div className="w-20 h-20 bg-gradient-to-br from-orange-600 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                    </svg>
                                </div>
                                <div className="flex-grow">
                                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                                        Certification Details
                                    </h2>
                                    <p className="text-gray-700 text-lg leading-relaxed">
                                        {course.certification}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            </SectionWrapper>

            {/* Enrollment CTA */}
            <SectionWrapper background="white">
                <div className="max-w-4xl mx-auto">
                    <section className="bg-slate-950 py-16 md:py-24 relative overflow-hidden rounded-lg shadow-xl">
                        <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                            style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                            }}
                        ></div>
                        <div className="absolute top-0 right-0 w-96 h-96 bg-[#ea580c] rounded-full mix-blend-screen filter blur-[100px] opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
                        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 text-center">
                            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight tracking-tight">
                                Ready to Elevate Your Skills?
                            </h2>
                            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed font-light mb-10">
                                Join {course.students}+ students who are already mastering {course.title} and transforming their careers.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/contact">
                                    <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                                        Enroll Now
                                    </Button>
                                </Link>
                                <button
                                    onClick={() => navigate(-1)}
                                    className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-all duration-200"
                                >
                                    Back to Courses
                                </button>
                            </div>
                        </div>
                    </section>
                </div>
            </SectionWrapper>
        </div>
    );
};

export default CourseDetail;
