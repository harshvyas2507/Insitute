import React, { useState } from 'react';
import SectionWrapper from '../components/SectionWrapper';
import Card from '../components/Card';
import Button from '../components/Button';

const VerifyCertificate = () => {
    const [certificateId, setCertificateId] = useState('');
    const [verificationResult, setVerificationResult] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    // Mock certificate data for demonstration
    const mockCertificates = {
        'CERT-2026-001': {
            valid: true,
            studentName: 'Sarah Johnson',
            courseName: 'Full Stack Web Development Bootcamp',
            issueDate: '2026-01-15',
            certificateId: 'CERT-2026-001'
        },
        'CERT-2026-002': {
            valid: true,
            studentName: 'Michael Chen',
            courseName: 'Data Science & Machine Learning',
            issueDate: '2026-01-20',
            certificateId: 'CERT-2026-002'
        }
    };

    const handleVerify = (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            const certificate = mockCertificates[certificateId.toUpperCase()];

            if (certificate) {
                setVerificationResult({
                    valid: true,
                    ...certificate
                });
            } else {
                setVerificationResult({
                    valid: false,
                    message: 'Certificate not found. Please check the certificate ID and try again.'
                });
            }

            setIsLoading(false);
        }, 1500);
    };

    const handleReset = () => {
        setCertificateId('');
        setVerificationResult(null);
    };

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
                <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-orange-600 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-orange-900/20">
                            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                            </svg>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-8 leading-tight tracking-tight">
                            Verify <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">Certificate</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-light">
                            Enter the certificate ID to verify its authenticity and view official details.
                        </p>
                    </div>
                </div>
            </section>

            {/* Verification Form */}
            <SectionWrapper background="white">
                <div className="max-w-2xl mx-auto">
                    <Card className="bg-white">
                        <div className="p-8 md:p-12">
                            <form onSubmit={handleVerify} className="space-y-6">
                                <div>
                                    <label htmlFor="certificateId" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Certificate ID
                                    </label>
                                    <input
                                        type="text"
                                        id="certificateId"
                                        value={certificateId}
                                        onChange={(e) => setCertificateId(e.target.value)}
                                        required
                                        className="w-full px-6 py-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent transition-all text-lg"
                                        placeholder="e.g., CERT-2026-001"
                                        disabled={isLoading}
                                    />
                                    <p className="mt-2 text-sm text-gray-500">
                                        The certificate ID can be found on your certificate document
                                    </p>
                                </div>

                                <Button
                                    type="submit"
                                    size="lg"
                                    className="w-full"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <span className="flex items-center justify-center">
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Verifying...
                                        </span>
                                    ) : (
                                        'Verify Certificate'
                                    )}
                                </Button>
                            </form>
                        </div>
                    </Card>
                </div>
            </SectionWrapper>

            {/* Verification Result */}
            {verificationResult && (
                <SectionWrapper background="gray">
                    <div className="max-w-2xl mx-auto">
                        {verificationResult.valid ? (
                            // Valid Certificate
                            <Card className="bg-white border-2 border-green-500">
                                <div className="p-8 md:p-12">
                                    <div className="text-center mb-8">
                                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <h2 className="text-3xl font-bold text-green-600 mb-2">
                                            Certificate Verified ✓
                                        </h2>
                                        <p className="text-gray-600">
                                            This is a valid certificate issued by EduInstitute
                                        </p>
                                    </div>

                                    <div className="space-y-4 bg-gray-50 rounded-lg p-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <p className="text-sm font-semibold text-gray-500 mb-1">Student Name</p>
                                                <p className="text-lg font-bold text-gray-900">{verificationResult.studentName}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-gray-500 mb-1">Certificate ID</p>
                                                <p className="text-lg font-bold text-gray-900">{verificationResult.certificateId}</p>
                                            </div>
                                            <div className="md:col-span-2">
                                                <p className="text-sm font-semibold text-gray-500 mb-1">Course Name</p>
                                                <p className="text-lg font-bold text-gray-900">{verificationResult.courseName}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-gray-500 mb-1">Issue Date</p>
                                                <p className="text-lg font-bold text-gray-900">
                                                    {new Date(verificationResult.issueDate).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-gray-500 mb-1">Status</p>
                                                <p className="text-lg font-bold text-green-600">Active</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-8 text-center">
                                        <Button variant="outline" onClick={handleReset}>
                                            Verify Another Certificate
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        ) : (
                            // Invalid Certificate
                            <Card className="bg-white border-2 border-red-500">
                                <div className="p-8 md:p-12 text-center">
                                    <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </div>
                                    <h2 className="text-3xl font-bold text-red-600 mb-4">
                                        Certificate Not Found
                                    </h2>
                                    <p className="text-gray-600 mb-8">
                                        {verificationResult.message}
                                    </p>
                                    <Button variant="outline" onClick={handleReset}>
                                        Try Again
                                    </Button>
                                </div>
                            </Card>
                        )}
                    </div>
                </SectionWrapper>
            )}

            {/* How to Find Certificate ID */}
            <SectionWrapper background="white">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            How to Find Your Certificate ID
                        </h2>
                        <p className="text-gray-600">
                            Follow these simple steps to locate your certificate ID
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                        <Card hover>
                            <div className="p-6 text-center">
                                <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-orange-600">1</span>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-3">
                                    Open Your Certificate
                                </h3>
                                <p className="text-gray-600 text-sm">
                                    Locate the digital or physical certificate you received upon course completion
                                </p>
                            </div>
                        </Card>

                        <Card hover>
                            <div className="p-6 text-center">
                                <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-orange-600">2</span>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-3">
                                    Find the ID
                                </h3>
                                <p className="text-gray-600 text-sm">
                                    The certificate ID is usually located at the bottom or in the corner of the document
                                </p>
                            </div>
                        </Card>

                        <Card hover>
                            <div className="p-6 text-center">
                                <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-orange-600">3</span>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-3">
                                    Enter & Verify
                                </h3>
                                <p className="text-gray-600 text-sm">
                                    Enter the ID in the form above and click verify to see the certificate details
                                </p>
                            </div>
                        </Card>
                    </div>

                    <div className="mt-12 text-center">
                        <Card className="bg-orange-50 border border-blue-200">
                            <div className="p-6">
                                <p className="text-gray-700">
                                    <strong>Need Help?</strong> If you can't find your certificate ID or have any questions,
                                    please <a href="/contact" className="text-orange-600 hover:underline font-semibold">contact our support team</a>.
                                </p>
                            </div>
                        </Card>
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
};

export default VerifyCertificate;
