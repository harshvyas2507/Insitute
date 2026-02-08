import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import Card from '../components/Card';

const WhyChooseUs = () => {
    const reasons = [
        {
            title: 'Industry-Expert Instructors',
            description: 'Learn from professionals who have worked at top companies like Google, Microsoft, Amazon, and Meta. Our instructors bring real-world experience and industry insights to every lesson.',
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
            ),
            stats: '50+ Expert Instructors'
        },
        {
            title: 'Hands-On Learning Approach',
            description: 'We believe in learning by doing. Every course includes practical projects, coding challenges, and real-world scenarios that prepare you for actual job responsibilities.',
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
            ),
            stats: '100+ Hands-On Projects'
        },
        {
            title: 'Flexible Learning Schedule',
            description: 'Study at your own pace with lifetime access to course materials. Whether you\'re a full-time professional or a student, our flexible schedule adapts to your lifestyle.',
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            stats: 'Learn Anytime, Anywhere'
        },
        {
            title: 'Career Support & Mentorship',
            description: 'Get personalized career guidance, resume reviews, interview preparation, and job placement assistance. Our career services team is dedicated to your success.',
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
            stats: '95% Job Placement Rate'
        },
        {
            title: 'Up-to-Date Curriculum',
            description: 'Our courses are constantly updated to reflect the latest industry trends and technologies. You\'ll always learn the most current and in-demand skills.',
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
            ),
            stats: 'Updated Quarterly'
        },
        {
            title: 'Vibrant Learning Community',
            description: 'Join a global community of learners. Collaborate on projects, participate in discussions, attend webinars, and network with peers and industry professionals.',
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            ),
            stats: '10,000+ Active Students'
        }
    ];

    const benefits = [
        {
            title: 'Affordable Pricing',
            description: 'Quality education shouldn\'t break the bank. We offer competitive pricing with flexible payment plans.',
            value: 'Starting at $399'
        },
        {
            title: 'Money-Back Guarantee',
            description: 'Not satisfied? Get a full refund within 30 days, no questions asked.',
            value: '30-Day Guarantee'
        },
        {
            title: 'Lifetime Access',
            description: 'Once enrolled, you have lifetime access to all course materials and updates.',
            value: 'Forever Yours'
        },
        {
            title: 'Industry Certifications',
            description: 'Earn certificates recognized by top employers and industry leaders worldwide.',
            value: 'Globally Recognized'
        }
    ];

    const achievements = [
        { number: '10,000+', label: 'Graduates' },
        { number: '500+', label: 'Hiring Partners' },
        { number: '95%', label: 'Success Rate' },
        { number: '4.8/5', label: 'Average Rating' }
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
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#ea580c] rounded-full mix-blend-screen filter blur-[100px] opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
                        Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600">TechVision</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed font-light">
                        Discover what makes us the preferred choice for thousands of students worldwide
                    </p>
                </div>
            </section>

            {/* Main Reasons */}
            <SectionWrapper background="white">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reasons.map((reason, index) => (
                        <Card key={index} hover className="h-full">
                            <div className="p-8 flex flex-col h-full">
                                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center mb-6 text-orange-600">
                                    {reason.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                    {reason.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed mb-4 flex-grow">
                                    {reason.description}
                                </p>
                                <div className="pt-4 border-t border-gray-100">
                                    <span className="text-orange-600 font-semibold">{reason.stats}</span>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </SectionWrapper>

            {/* Benefits Grid */}
            <SectionWrapper background="gray">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Additional Benefits
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        More reasons to start your learning journey with us
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {benefits.map((benefit, index) => (
                        <Card key={index} hover className="bg-white">
                            <div className="p-8">
                                <div className="flex items-start justify-between mb-4">
                                    <h3 className="text-xl font-bold text-gray-900 flex-grow">
                                        {benefit.title}
                                    </h3>
                                    <span className="ml-4 px-4 py-2 bg-gradient-to-r from-orange-600 to-amber-600 text-white text-sm font-semibold rounded-full whitespace-nowrap">
                                        {benefit.value}
                                    </span>
                                </div>
                                <p className="text-gray-600 leading-relaxed">
                                    {benefit.description}
                                </p>
                            </div>
                        </Card>
                    ))}
                </div>
            </SectionWrapper>

            {/* Achievements */}
            <SectionWrapper background="white">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Our Track Record
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Numbers that speak for themselves
                    </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {achievements.map((achievement, index) => (
                        <div key={index} className="text-center">
                            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-3">
                                {achievement.number}
                            </div>
                            <div className="text-gray-600 font-medium">{achievement.label}</div>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            {/* Comparison Section */}
            <SectionWrapper background="gradient">
                <div className="max-w-4xl mx-auto">
                    <Card className="bg-white overflow-hidden">
                        <div className="p-8 md:p-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                                EduInstitute vs Traditional Education
                            </h2>
                            <div className="space-y-4">
                                {[
                                    { feature: 'Cost', us: '$399 - $599', others: '$10,000 - $50,000+' },
                                    { feature: 'Duration', us: '4-8 Months', others: '2-4 Years' },
                                    { feature: 'Flexibility', us: 'Learn at your pace', others: 'Fixed schedule' },
                                    { feature: 'Career Support', us: 'Included', others: 'Limited or extra cost' },
                                    { feature: 'Industry Relevance', us: 'Updated quarterly', others: 'Outdated curriculum' },
                                    { feature: 'Practical Projects', us: '10+ per course', others: '1-2 capstone projects' }
                                ].map((item, index) => (
                                    <div key={index} className="grid grid-cols-3 gap-4 py-4 border-b border-gray-100 last:border-0">
                                        <div className="font-semibold text-gray-900">{item.feature}</div>
                                        <div className="text-green-600 font-medium">✓ {item.us}</div>
                                        <div className="text-gray-500">{item.others}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Card>
                </div>
            </SectionWrapper>

            {/* CTA */}
            <SectionWrapper background="white">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 md:p-12 text-center text-white">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Ready to Transform Your Career?
                    </h2>
                    <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-lg">
                        Join thousands of successful students who chose EduInstitute for their learning journey
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="/courses"
                            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl"
                        >
                            Explore Courses
                        </a>
                        <a
                            href="/contact"
                            className="inline-block px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-200"
                        >
                            Contact Us
                        </a>
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
};

export default WhyChooseUs;
