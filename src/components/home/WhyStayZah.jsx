import React from 'react';
import { FiShield, FiHeart, FiCoffee } from 'react-icons/fi';

const WhyStayZah = () => {
    const features = [
        {
            icon: <FiShield className="w-12 h-12 text-brandCoral" />,
            title: 'Uncompromised Safety',
            description: 'Biometric access, 24/7 security personnel, and CCTV surveillance ensuring peace of mind.',
        },
        {
            icon: <FiHeart className="w-12 h-12 text-brandCoral" />,
            title: 'Vibrant Community',
            description: 'Connect with like-minded women through curated events, workshops, and networking sessions.',
        },
        {
            icon: <FiCoffee className="w-12 h-12 text-brandCoral" />,
            title: 'Premium Comfort',
            description: 'Fully furnished spaces with housekeeping, high-speed WiFi, and nutritious meals included.',
        },
    ];

    return (
        <section className="py-20 bg-mutedSand/30">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-charcoal mb-4">Why Choose StayZah?</h2>
                    <p className="text-charcoal/70 max-w-2xl mx-auto">More than just a place to sleep. It's a lifestyle designed for you.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 text-center group">
                            <div className="bg-softRose w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-heading font-bold text-charcoal mb-4">{feature.title}</h3>
                            <p className="text-charcoal/70 leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyStayZah;
