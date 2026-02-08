import React, { useState } from 'react';
import SectionWrapper from '../components/SectionWrapper';
import Card from '../components/Card';
import Button from '../components/Button';
import AnimatedSection from '../components/AnimatedSection';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Form submission logic would go here
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    };

    const contactInfo = [
        {
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
            title: 'Visit Our Campus',
            details: ['TechVision Campus, SG Highway', 'Ahmedabad, Gujarat 380015', 'India']
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
            title: 'Email Us',
            details: ['admissions@techvision.edu.in', 'careers@techvision.edu.in', 'info@techvision.edu.in']
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
            ),
            title: 'Call Us',
            details: ['+91-79-26564000', '+91-79-26564001', 'Mon-Sat: 9AM - 6PM IST']
        }
    ];

    return (
        <div className="min-h-screen pt-20">
            {/* Hero Section */}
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
                        <span className="text-[#ea580c] font-bold tracking-widest uppercase text-xs md:text-sm mb-4 block">Get in Touch</span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-8 leading-tight tracking-tight">
                            Contact Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ea580c] to-orange-400">Admissions Team</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
                            Have questions about our programs or admissions? Reach out to our team for expert guidance.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Contact Info Cards */}
            <SectionWrapper background="white" className="-mt-16 pt-0 relative z-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {contactInfo.map((info, index) => (
                        <AnimatedSection key={index} delay={index * 0.1}>
                            <Card className="p-8 text-center h-full hover:shadow-xl transition-shadow duration-300 border border-slate-100">
                                <div className="w-14 h-14 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6 text-[#ea580c]">
                                    {info.icon}
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-4">{info.title}</h3>
                                <div className="space-y-2">
                                    {info.details.map((detail, idx) => (
                                        <p key={idx} className="text-slate-600 text-sm">{detail}</p>
                                    ))}
                                </div>
                            </Card>
                        </AnimatedSection>
                    ))}
                </div>
            </SectionWrapper>

            {/* Contact Form & Map */}
            <SectionWrapper background="gray">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Contact Form */}
                    <AnimatedSection>
                        <div>
                            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                                Send Us a Message
                            </h2>
                            <p className="text-slate-600 mb-8 text-lg">
                                Fill out the form below and our admissions team will get back to you within 24 hours.
                            </p>

                            <Card className="p-8 md:p-10 border border-slate-200">
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                                                Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ea580c] focus:border-transparent transition-all"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                                                Email Address *
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ea580c] focus:border-transparent transition-all"
                                                placeholder="john@example.com"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-2">
                                                Phone Number
                                            </label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ea580c] focus:border-transparent transition-all"
                                                placeholder="+91 98765 43210"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="subject" className="block text-sm font-semibold text-slate-700 mb-2">
                                                Subject *
                                            </label>
                                            <select
                                                id="subject"
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ea580c] focus:border-transparent transition-all"
                                            >
                                                <option value="">Select a subject</option>
                                                <option value="admissions">Admissions Inquiry</option>
                                                <option value="courses">Program Details</option>
                                                <option value="corporate">Corporate Training</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">
                                            Message *
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows="4"
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ea580c] focus:border-transparent transition-all resize-none"
                                            placeholder="Tell us how we can help you..."
                                        ></textarea>
                                    </div>

                                    <Button type="submit" size="lg" className="w-full bg-gradient-to-r from-[#ea580c] to-[#9a3412] hover:shadow-xl">
                                        Send Message
                                    </Button>
                                </form>
                            </Card>
                        </div>
                    </AnimatedSection>

                    {/* Map & Office Info */}
                    <div className="space-y-8">
                        <AnimatedSection delay={0.2}>
                            <Card className="overflow-hidden border border-slate-200 h-96 bg-slate-100 flex items-center justify-center relative">
                                {/* Placeholder for Map */}
                                <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
                                    <div className="text-center text-slate-500">
                                        <svg className="w-16 h-16 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <p className="font-medium text-lg">Interactive Map</p>
                                        <p className="text-sm mt-1">TechVision Campus, Ahmedabad</p>
                                    </div>
                                </div>
                                <iframe
                                    className="w-full h-full opacity-100"
                                    title="map"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.697921617028!2d72.5028!3d23.0338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5bd449%3A0x469e354924a4ea0b!2sSarkhej%20-%20Gandhinagar%20Hwy%2C%20Ahmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1625576000000!5m2!1sen!2sin"
                                    loading="lazy"
                                ></iframe>
                            </Card>
                        </AnimatedSection>

                        <AnimatedSection delay={0.3}>
                            <Card className="p-8 border border-slate-200 bg-[#f8fafc]">
                                <h3 className="text-xl font-bold text-slate-900 mb-4">Admissions Office Hours</h3>
                                <div className="space-y-3 text-slate-600">
                                    <div className="flex justify-between border-b border-slate-200 pb-2">
                                        <span>Monday - Friday</span>
                                        <span className="font-medium text-slate-900">9:00 AM - 6:00 PM</span>
                                    </div>
                                    <div className="flex justify-between border-b border-slate-200 pb-2">
                                        <span>Saturday</span>
                                        <span className="font-medium text-slate-900">9:00 AM - 2:00 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Sunday</span>
                                        <span className="font-medium text-red-500">Closed</span>
                                    </div>
                                </div>
                            </Card>
                        </AnimatedSection>
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
};

export default Contact;
