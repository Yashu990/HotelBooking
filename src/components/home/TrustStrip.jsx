import React from 'react';
import { FiShield, FiUsers, FiMapPin, FiHome } from 'react-icons/fi';

const TrustStrip = () => {
    const stats = [
        { icon: <FiUsers />, label: '2,000+ Residents' },
        { icon: <FiMapPin />, label: '15+ Locations' },
        { icon: <FiHome />, label: '95% Occupancy' },
        { icon: <FiShield />, label: '24/7 Security' },
    ];

    return (
        <section className="py-10 bg-white border-b border-gray-100">
            <div className="container mx-auto px-4">
                <div className="flex flex-wrap justify-center gap-6 md:gap-12 items-center opacity-80">
                    {stats.map((stat, index) => (
                        <div key={index} className="flex items-center space-x-2 bg-mutedSand px-4 py-2 rounded-full shadow-sm text-charcoal font-medium text-sm md:text-base hover:scale-105 transition-transform cursor-default">
                            <span className="text-brandCoral text-lg">{stat.icon}</span>
                            <span>{stat.label}</span>
                        </div>
                    ))}
                    <div className="hidden md:block w-px h-8 bg-gray-300 mx-4"></div>
                    <p className="text-sm text-gray-500 font-medium">Featured in: Vogue, Elle, YourStory</p>
                </div>
            </div>
        </section>
    );
};

export default TrustStrip;
