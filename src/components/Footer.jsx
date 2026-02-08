import React from 'react';
import { Link } from 'react-router-dom';
import { instituteInfo } from '../data/instituteData';
import Button from './Button';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        programs: [
            { name: 'Full Stack Development', path: '/courses/full-stack' },
            { name: 'Data Science & AI', path: '/courses/data-science' },
            { name: 'Cloud Computing', path: '/courses/cloud-computing' },
            { name: 'Cybersecurity', path: '/courses/cybersecurity' },
        ],
        admissions: [
            { name: 'Admission Process', path: '/admissions' },
            { name: 'Fee Structure', path: '/fees' },
            { name: 'Scholarships', path: '/scholarships' },
            { name: 'Campus Visit', path: '/contact' },
        ],
        institute: [
            { name: 'About Us', path: '/about' },
            { name: 'Leadership', path: '/about#leadership' },
            { name: 'Careers', path: '/careers' },
            { name: 'Contact', path: '/contact' },
        ],
        resources: [
            { name: 'Blog', path: '/blog' },
            { name: 'Alumni Network', path: '/alumni' },
            { name: 'Verify Certificate', path: '/verify-certificate' },
            { name: 'Student Portal', path: '/student-login' },
        ]
    };

    return (
        <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
            {/* Main Footer Content */}
            <div className="container mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">

                    {/* Brand Column */}
                    <div className="lg:col-span-4 space-y-6">
                        <Link to="/" className="flex items-center space-x-3 group">
                            <div className="w-12 h-12 bg-gradient-to-br from-[#ea580c] to-[#9a3412] rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-orange-900/50 transition-all duration-300">
                                <span className="text-white font-bold text-2xl">T</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold text-white leading-tight">
                                    TechVision
                                </span>
                                <span className="text-xs text-slate-400 font-medium tracking-wide">
                                    INSTITUTE OF EXCELLENCE
                                </span>
                            </div>
                        </Link>

                        <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                            Premier educational institution dedicated to shaping industry leaders through world-class curriculum, expert mentorship, and practical training.
                        </p>

                        <div className="flex space-x-4 pt-2">
                            {['twitter', 'facebook', 'linkedin', 'instagram'].map((social) => (
                                <a
                                    key={social}
                                    href={`#${social}`}
                                    className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#ea580c] hover:text-white transition-all duration-300"
                                    aria-label={`Follow us on ${social}`}
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10z" fillOpacity="0.1" />
                                        <circle cx="12" cy="12" r="2" />
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div className="lg:col-span-2">
                        <h3 className="text-white font-semibold text-lg mb-6">Programs</h3>
                        <ul className="space-y-3">
                            {footerLinks.programs.map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path} className="text-sm text-slate-400 hover:text-white transition-colors duration-200 block py-1">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-2">
                        <h3 className="text-white font-semibold text-lg mb-6">Admissions</h3>
                        <ul className="space-y-3">
                            {footerLinks.admissions.map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path} className="text-sm text-slate-400 hover:text-white transition-colors duration-200 block py-1">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-4">
                        <h3 className="text-white font-semibold text-lg mb-6">Stay Updated</h3>
                        <p className="text-sm text-slate-400 mb-4">
                            Subscribe to our newsletter for the latest updates, industry insights, and career tips.
                        </p>

                        <form className="space-y-3">
                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-[#ea580c] focus:ring-1 focus:ring-[#ea580c] transition-all"
                                />
                            </div>
                            <Button variant="primary" size="md" className="w-full bg-[#ea580c] hover:bg-orange-600 border-none">
                                Subscribe Now
                            </Button>
                        </form>

                        <div className="mt-8 pt-6 border-t border-slate-800">
                            <div className="flex items-start space-x-3 text-sm text-slate-400">
                                <svg className="w-5 h-5 text-[#ea580c] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span>{instituteInfo.contact.address}</span>
                            </div>
                            <div className="flex items-center space-x-3 text-sm text-slate-400 mt-3">
                                <svg className="w-5 h-5 text-[#ea580c] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <span>{instituteInfo.contact.phone}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="bg-slate-950 py-6 border-t border-slate-900">
                <div className="container mx-auto px-4 md:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-xs sm:text-sm text-slate-500">
                    <p>&copy; {currentYear} TechVision Institute. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link to="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
