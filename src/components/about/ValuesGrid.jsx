import React from 'react';
import { FiShield, FiHeart, FiUsers, FiZap } from 'react-icons/fi';

const ValuesGrid = () => {
    const values = [
        {
            icon: <FiShield className="w-10 h-10" />,
            title: 'Safety First',
            description: 'Biometric access, 24/7 security, and CCTV monitoring ensure your peace of mind.',
        },
        {
            icon: <FiHeart className="w-10 h-10" />,
            title: 'Respect',
            description: 'Every voice matters. We foster an inclusive environment where diversity is celebrated.',
        },
        {
            icon: <FiUsers className="w-10 h-10" />,
            title: 'Community',
            description: 'Building connections through curated events, workshops, and shared experiences.',
        },
        {
            icon: <FiZap className="w-10 h-10" />,
            title: 'Empowerment',
            description: 'Supporting personal and professional growth through mentorship and resources.',
        },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-center text-charcoal mb-4">Our Core Values</h2>
                <p className="text-center text-charcoal/70 mb-16 max-w-2xl mx-auto">
                    These principles guide everything we do at StayZah.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {values.map((value, index) => (
                        <div key={index} className="text-center group">
                            <div className="bg-softRose w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-brandCoral group-hover:bg-brandCoral group-hover:text-white transition-all duration-300 group-hover:scale-110">
                                {value.icon}
                            </div>
                            <h3 className="text-xl font-heading font-bold text-charcoal mb-3">{value.title}</h3>
                            <p className="text-charcoal/70 text-sm leading-relaxed">{value.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ValuesGrid;
