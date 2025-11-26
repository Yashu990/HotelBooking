import React from 'react';
import { FiAlertCircle, FiCheckCircle, FiTrendingUp } from 'react-icons/fi';

const StoryTimeline = () => {
    const timeline = [
        {
            icon: <FiAlertCircle className="w-8 h-8" />,
            title: 'The Challenge',
            year: '2018',
            description: 'Our founders experienced firsthand the struggle of finding safe, quality housing in metropolitan cities. Stories of unsafe accommodations and isolated living drove us to action.',
        },
        {
            icon: <FiCheckCircle className="w-8 h-8" />,
            title: 'The Solution',
            year: '2019',
            description: 'StayZah was founded with a clear mission: provide premium co-living spaces exclusively for women. Our first property in Green Park, Delhi opened with 20 residents.',
        },
        {
            icon: <FiTrendingUp className="w-8 h-8" />,
            title: 'The Scale',
            year: '2025',
            description: 'Today, we serve 2,000+ residents across 15+ locations in major Indian cities. Our community has grown, but our commitment to safety and quality remains unwavering.',
        },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-center text-charcoal mb-16">Our Journey</h2>

                <div className="relative">
                    {/* Timeline line */}
                    <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-brandCoral/20"></div>

                    <div className="space-y-12 md:space-y-24">
                        {timeline.map((item, index) => (
                            <div key={index} className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                                    <div className="bg-mutedSand p-8 rounded-2xl shadow-sm">
                                        <div className="text-brandCoral font-bold text-sm mb-2">{item.year}</div>
                                        <h3 className="text-2xl font-heading font-bold text-charcoal mb-4">{item.title}</h3>
                                        <p className="text-charcoal/70 leading-relaxed">{item.description}</p>
                                    </div>
                                </div>

                                <div className="relative z-10">
                                    <div className="w-16 h-16 bg-brandCoral text-white rounded-full flex items-center justify-center shadow-lg">
                                        {item.icon}
                                    </div>
                                </div>

                                <div className="flex-1 hidden md:block"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StoryTimeline;
