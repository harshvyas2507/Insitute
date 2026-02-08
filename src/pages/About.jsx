import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import Card from '../components/Card';

const About = () => {
    const values = [
        {
            title: 'Excellence',
            description: 'We strive for excellence in everything we do, from curriculum design to student support.',
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
            )
        },
        {
            title: 'Innovation',
            description: 'We embrace new technologies and teaching methods to provide cutting-edge education.',
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
            )
        },
        {
            title: 'Integrity',
            description: 'We maintain the highest standards of honesty and ethical conduct in all our interactions.',
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            )
        },
        {
            title: 'Community',
            description: 'We foster a supportive learning community where everyone can thrive and succeed.',
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            )
        }
    ];

    const team = [
        {
            name: 'Dr. Rajesh Shah',
            role: 'Founder & CEO',
            bio: 'Prominent educationalist with 25+ years of experience in shaping Gujarat\'s technical landscape.',
            initials: 'RS'
        },
        {
            name: 'Meera Patel',
            role: 'Chief Academic Officer',
            bio: 'Expert in industry-aligned curriculum design with a focus on Ahmedabad\'s growing tech sector.',
            initials: 'MP'
        },
        {
            name: 'Aaryan Mehta',
            role: 'Head of Technology',
            bio: 'Tech veteran formerly with leading global firms, now driving innovation at TechVision.',
            initials: 'AM'
        },
        {
            name: 'Shruti Desai',
            role: 'Director of Student Success',
            bio: 'Dedicated to empowering local talent and ensuring top-tier placements for our students.',
            initials: 'SD'
        }
    ];

    const milestones = [
        { year: '2015', event: 'TechVision Founded in Ahmedabad' },
        { year: '2017', event: 'Expanded to SG Highway Campus' },
        { year: '2019', event: 'Partnered with Gujarat Tech University' },
        { year: '2021', event: 'Launched Online Learning for Professionals' },
        { year: '2023', event: '10,000+ Alumni Milestone' },
        { year: '2026', event: 'Gujarat\'s Leading Tech Institute' }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="bg-slate-950 py-24 md:py-32 relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                ></div>
                <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <span className="text-[#ea580c] font-bold tracking-widest uppercase text-xs md:text-sm mb-4 block">About Our Institution</span>
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight tracking-tight">
                            Providing Excellence in <br className="hidden md:block" /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ea580c] to-indigo-400">Professional Education</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
                            We are dedicated to transforming lives through innovative learning methodologies and industry-aligned skill development. Join us in shaping the future of education.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <SectionWrapper background="white">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    <Card className="bg-gradient-to-br from-orange-50 to-amber-50">
                        <div className="p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-orange-600 to-amber-600 rounded-full flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
                            <p className="text-gray-700 leading-relaxed">
                                To empower individuals worldwide with the skills and knowledge they need to succeed in the digital age. We believe education should be accessible, affordable, and aligned with industry needs.
                            </p>
                        </div>
                    </Card>
                    <Card className="bg-gradient-to-br from-orange-50 to-pink-50">
                        <div className="p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-orange-600 to-pink-600 rounded-full flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
                            <p className="text-gray-700 leading-relaxed">
                                To become the world's leading platform for professional education, where learners can acquire cutting-edge skills and transform their careers through personalized, high-quality learning experiences.
                            </p>
                        </div>
                    </Card>
                </div>
            </SectionWrapper>

            {/* Core Values */}
            <SectionWrapper background="gray">
                <div className="text-center mb-16 md:mb-24">
                    <span className="text-[#ea580c] font-bold tracking-widest uppercase text-xs md:text-sm mb-4 block">Our DNA</span>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
                        Our Core Values
                    </h2>
                    <p className="text-slate-600 max-w-2xl mx-auto text-lg md:text-xl font-light">
                        The principles that define our culture and drive our success.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
                    {values.map((value, index) => (
                        <Card key={index} className="p-8 text-center bg-white border border-slate-200/50 hover:-translate-y-2 hover:shadow-xl transition-all duration-500 rounded-3xl group relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-[#ea580c] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                            <div className="w-16 h-16 bg-slate-50 text-[#ea580c] rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:bg-[#ea580c] group-hover:text-white transition-all duration-500 border border-slate-100 group-hover:border-transparent shadow-sm">
                                {value.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-[#ea580c] transition-colors">
                                {value.title}
                            </h3>
                            <p className="text-slate-600 text-sm md:text-base leading-relaxed font-light">
                                {value.description}
                            </p>
                        </Card>
                    ))}
                </div>
            </SectionWrapper>

            {/* Our Journey */}
            <SectionWrapper background="white">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Our Journey
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        A decade of growth and innovation
                    </p>
                </div>
                <div className="max-w-4xl mx-auto">
                    <div className="relative">
                        {/* Timeline Line */}
                        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-orange-600 to-amber-600 hidden md:block"></div>

                        {/* Milestones */}
                        <div className="space-y-8">
                            {milestones.map((milestone, index) => (
                                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                                    <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'}`}>
                                        <Card hover>
                                            <div className="p-6">
                                                <div className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-2">
                                                    {milestone.year}
                                                </div>
                                                <div className="text-gray-700 font-medium">
                                                    {milestone.event}
                                                </div>
                                            </div>
                                        </Card>
                                    </div>
                                    <div className="hidden md:flex w-2/12 justify-center">
                                        <div className="w-4 h-4 bg-gradient-to-br from-orange-600 to-amber-600 rounded-full border-4 border-white shadow-lg"></div>
                                    </div>
                                    <div className="hidden md:block w-5/12"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            {/* Leadership Team */}
            <SectionWrapper background="gradient">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Meet Our Leadership
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Experienced professionals dedicated to your success
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {team.map((member, index) => (
                        <Card key={index} hover>
                            <div className="p-6 text-center">
                                <div className="w-24 h-24 bg-gradient-to-br from-orange-600 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-white font-bold text-2xl">
                                        {member.initials}
                                    </span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-1">
                                    {member.name}
                                </h3>
                                <div className="text-orange-600 font-medium text-sm mb-3">
                                    {member.role}
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {member.bio}
                                </p>
                            </div>
                        </Card>
                    ))}
                </div>
            </SectionWrapper>
        </div>
    );
};

export default About;
