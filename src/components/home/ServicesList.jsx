import React from 'react';
import { FiWifi, FiCoffee, FiMonitor, FiTruck, FiLock, FiCalendar } from 'react-icons/fi';

const ServicesList = () => {
    const services = [
        { icon: <FiWifi />, label: 'High-Speed WiFi' },
        { icon: <FiCoffee />, label: 'Nutritious Meals' },
        { icon: <FiTruck />, label: 'Housekeeping' },
        { icon: <FiLock />, label: 'Smart Security' },
        { icon: <FiMonitor />, label: 'Co-working Spaces' },
        { icon: <FiCalendar />, label: 'Community Events' },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-heading font-bold text-charcoal mb-4">Everything You Need</h2>
                    <p className="text-charcoal/70">All-inclusive amenities for a hassle-free life.</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="flex flex-col items-center text-center group">
                            <div className="w-16 h-16 rounded-full bg-mutedSand flex items-center justify-center text-2xl text-charcoal mb-4 group-hover:bg-brandCoral group-hover:text-white transition-colors duration-300">
                                {service.icon}
                            </div>
                            <p className="font-medium text-charcoal">{service.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesList;
