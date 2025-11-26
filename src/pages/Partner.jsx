import React from 'react';
import { FiCheck, FiTrendingUp, FiShield, FiUsers } from 'react-icons/fi';

const Partner = () => {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <div className="bg-charcoal text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Partner with StayZah</h1>
                    <p className="text-xl opacity-90 max-w-2xl mx-auto">
                        Transform your property into a premium co-living space and earn higher returns
                    </p>
                    <button className="mt-8 bg-brandCoral text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-transform hover:scale-105">
                        List Your Property
                    </button>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                {/* Why Partner */}
                <section className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-charcoal mb-4">Why Partner With Us?</h2>
                        <p className="text-charcoal/70 max-w-2xl mx-auto">
                            We take care of everything while you enjoy steady returns
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                icon: <FiTrendingUp className="w-8 h-8" />,
                                title: 'Higher Yields',
                                description: 'Earn 30-40% higher rental yields compared to traditional renting.',
                            },
                            {
                                icon: <FiShield className="w-8 h-8" />,
                                title: 'Zero Hassle',
                                description: 'We handle maintenance, tenant acquisition, and day-to-day operations.',
                            },
                            {
                                icon: <FiUsers className="w-8 h-8" />,
                                title: 'Verified Tenants',
                                description: 'Strict background checks and verification for all residents.',
                            },
                            {
                                icon: <FiCheck className="w-8 h-8" />,
                                title: 'Property Upkeep',
                                description: 'Regular maintenance and professional cleaning to keep your asset pristine.',
                            },
                        ].map((item, index) => (
                            <div key={index} className="bg-mutedSand/30 p-6 rounded-2xl text-center hover:shadow-lg transition-shadow">
                                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center text-brandCoral mx-auto mb-4 shadow-sm">
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-heading font-bold text-charcoal mb-2">{item.title}</h3>
                                <p className="text-charcoal/70 text-sm">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Form Section */}
                <section className="max-w-3xl mx-auto bg-white border border-gray-200 rounded-3xl p-8 md:p-12 shadow-sm">
                    <h2 className="text-3xl font-heading font-bold text-charcoal mb-6 text-center">Get a Free Property Assessment</h2>
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">Name</label>
                                <input type="text" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brandCoral focus:border-transparent" placeholder="Your Name" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">Phone Number</label>
                                <input type="tel" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brandCoral focus:border-transparent" placeholder="+91 98765 43210" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-charcoal mb-2">Property Location</label>
                            <input type="text" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brandCoral focus:border-transparent" placeholder="City, Area" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">Property Type</label>
                                <select className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brandCoral focus:border-transparent">
                                    <option>Apartment Building</option>
                                    <option>Independent House</option>
                                    <option>Villa</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">Number of Rooms</label>
                                <input type="number" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brandCoral focus:border-transparent" placeholder="e.g. 10" />
                            </div>
                        </div>

                        <button type="submit" className="w-full bg-brandCoral text-white py-4 rounded-lg font-medium hover:bg-opacity-90 transition-colors">
                            Submit Details
                        </button>
                    </form>
                </section>
            </div>
        </div>
    );
};

export default Partner;
