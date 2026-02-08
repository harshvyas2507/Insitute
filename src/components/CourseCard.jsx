import React from 'react';
import { Link } from 'react-router-dom';
import Card from './Card';
import Button from './Button';

const CourseCard = ({ course }) => {
    return (
        <Card hover className="h-full flex flex-col group border border-slate-100 hover:border-slate-200">
            {/* Image/Gradient Header for visual interest */}
            <div className={`h-2 bg-gradient-to-r ${course.color || 'from-[#ea580c] to-[#9a3412]'}`}></div>

            <div className="p-6 md:p-8 flex flex-col h-full">
                {/* Category Badge */}
                <div className="mb-4">
                    <span className="inline-flex items-center px-3 py-1 bg-slate-50 text-[#ea580c] text-xs font-semibold rounded-md uppercase tracking-wider">
                        {course.category}
                    </span>
                </div>

                {/* Course Title */}
                <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-[#ea580c] transition-colors duration-200">
                    {course.title}
                </h3>

                {/* Course Description */}
                <p className="text-slate-600 text-sm mb-6 flex-grow line-clamp-3 leading-relaxed">
                    {course.description}
                </p>

                {/* Course Meta */}
                <div className="space-y-4 mt-auto">
                    <div className="flex items-center justify-between text-sm text-slate-500 pt-4 border-t border-slate-100">
                        <div className="flex items-center space-x-2">
                            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="font-medium">{course.duration}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                            <span className="font-medium">{course.students}+ Enrolled</span>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <div className="pt-2">
                        <Link to={`/courses/${course.slug}`}>
                            <div className="w-full flex items-center justify-center px-4 py-2 border border-[#ea580c] text-[#ea580c] rounded-lg text-sm font-semibold hover:bg-[#ea580c] hover:text-white transition-all duration-300">
                                View Program Details
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default CourseCard;
