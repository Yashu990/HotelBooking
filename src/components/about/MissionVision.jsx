import React from 'react';

const MissionVision = () => {
    return (
        <section className="py-20 bg-mutedSand/30">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Mission */}
                    <div className="bg-white p-10 rounded-2xl shadow-sm">
                        <div className="bg-brandCoral/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                            <svg className="w-8 h-8 text-brandCoral" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-heading font-bold text-charcoal mb-4">Our Mission</h3>
                        <p className="text-charcoal/80 leading-relaxed">
                            To provide safe, stylish, and community-driven living spaces that empower working women
                            to focus on their careers and personal growth without compromising on comfort or security.
                        </p>
                    </div>

                    {/* Vision */}
                    <div className="bg-white p-10 rounded-2xl shadow-sm">
                        <div className="bg-brandCoral/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                            <svg className="w-8 h-8 text-brandCoral" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-heading font-bold text-charcoal mb-4">Our Vision</h3>
                        <p className="text-charcoal/80 leading-relaxed">
                            To be India's most trusted co-living brand for women, setting the standard for quality,
                            safety, and community in urban living spaces across every major city.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MissionVision;
