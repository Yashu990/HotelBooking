import React from 'react';

const ImpactStats = () => {
    const stats = [
        { number: '2,000+', label: 'Residents Served' },
        { number: '15+', label: 'Cities Covered' },
        { number: '300+', label: 'Community Events' },
        { number: '50+', label: 'Property Partners' },
        { number: '98%', label: 'Satisfaction Rate' },
        { number: '24/7', label: 'Support Available' },
    ];

    return (
        <section className="py-20 bg-charcoal text-white">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4">Our Impact</h2>
                <p className="text-center opacity-80 mb-16 max-w-2xl mx-auto">
                    Numbers that reflect our commitment to empowering women across India.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="text-4xl md:text-5xl font-heading font-bold text-brandCoral mb-2">
                                {stat.number}
                            </div>
                            <div className="text-sm md:text-base opacity-80">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ImpactStats;
