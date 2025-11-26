import React, { useState } from 'react';
import { FiCheck, FiX, FiShield, FiHome, FiCoffee, FiTool, FiBriefcase, FiStar } from 'react-icons/fi';
import { CompareTable } from '../components/complex';

const Services = () => {
    const [selectedTier, setSelectedTier] = useState('premium');

    const coreServices = [
        {
            icon: <FiHome className="w-8 h-8" />,
            title: 'Housekeeping',
            description: 'Professional cleaning twice a week for your room and common areas daily.',
        },
        {
            icon: <FiCoffee className="w-8 h-8" />,
            title: 'Meals',
            description: 'Nutritious breakfast and dinner prepared by professional chefs. Vegetarian and non-veg options.',
        },
        {
            icon: <FiShield className="w-8 h-8" />,
            title: '24/7 Security',
            description: 'Biometric access, CCTV surveillance, and trained security personnel round the clock.',
        },
        {
            icon: <FiTool className="w-8 h-8" />,
            title: 'Maintenance',
            description: 'Quick response to repairs and maintenance requests. Average response time: 2 hours.',
        },
        {
            icon: <FiBriefcase className="w-8 h-8" />,
            title: 'Concierge',
            description: 'Assistance with packages, bookings, local recommendations, and daily needs.',
        },
        {
            icon: <FiStar className="w-8 h-8" />,
            title: 'High-Speed WiFi',
            description: 'Unlimited fiber internet with 100+ Mbps speed in all areas.',
        },
    ];

    const addOns = [
        {
            name: 'Wellness Meal Plan',
            price: '₹3,000/month',
            description: 'Customized nutrition plans with macro tracking and specialized dietary options.',
        },
        {
            name: 'Personalized Decor',
            price: '₹5,000 one-time',
            description: 'Professional interior styling of your room with your choice of color scheme and accessories.',
        },
        {
            name: 'Airport Transfer',
            price: '₹1,200 per trip',
            description: 'Safe, reliable pickup/drop service to and from the airport at any time.',
        },
        {
            name: 'Executive Services',
            price: '₹8,000/month',
            description: 'Dry cleaning, laundry pick-up/delivery, ironing, and wardrobe management.',
        },
        {
            name: 'Gym Membership',
            price: '₹2,500/month',
            description: 'Access to partner premium gyms near your location with trainer support.',
        },
        {
            name: 'Weekly Therapy Sessions',
            price: '₹4,000/month',
            description: 'Licensed therapist sessions (4 sessions/month) for mental wellness.',
        },
    ];

    const tiers = [
        {
            name: 'Standard',
            price: '₹18,000',
            color: 'bg-gray-100',
            borderColor: 'border-gray-300',
            features: {
                'Room Type': 'Shared Double',
                'Housekeeping': '2x per week',
                'Meals': 'Breakfast + Dinner',
                'WiFi Speed': '50 Mbps',
                'Security': '24/7 Basic',
                'Maintenance': '4-hour response',
                'Concierge': 'Limited hours',
                'Laundry': 'Self-service',
                'Parking': 'Not included',
                'Events': 'Access to all',
            },
        },
        {
            name: 'Premium',
            price: '₹25,000',
            color: 'bg-brandCoral/10',
            borderColor: 'border-brandCoral',
            popular: true,
            features: {
                'Room Type': 'Private Single',
                'Housekeeping': '3x per week',
                'Meals': 'All 3 meals',
                'WiFi Speed': '100 Mbps',
                'Security': '24/7 Premium',
                'Maintenance': '2-hour response',
                'Concierge': '24/7 available',
                'Laundry': '1x per week',
                'Parking': 'Included',
                'Events': 'Priority access',
            },
        },
        {
            name: 'Executive',
            price: '₹35,000',
            color: 'bg-purple-50',
            borderColor: 'border-purple-400',
            features: {
                'Room Type': 'Luxe Studio',
                'Housekeeping': 'Daily',
                'Meals': 'Custom menu',
                'WiFi Speed': '200 Mbps',
                'Security': 'Premium + biometric',
                'Maintenance': '1-hour response',
                'Concierge': 'Dedicated support',
                'Laundry': 'Daily pick-up',
                'Parking': 'Reserved spot',
                'Events': 'VIP access',
            },
        },
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <div className="bg-gradient-to-r from-charcoal to-gray-800 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Our Services</h1>
                    <p className="text-xl opacity-90 max-w-2xl mx-auto">
                        Premium services designed to make your life effortless and comfortable
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                {/* Core Services */}
                <section className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-charcoal mb-4">
                            Core Services Included
                        </h2>
                        <p className="text-charcoal/70 max-w-2xl mx-auto">
                            All our packages come with these essential services at no extra cost
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {coreServices.map((service, index) => (
                            <div key={index} className="bg-mutedSand/30 p-8 rounded-2xl hover:shadow-lg transition-shadow">
                                <div className="bg-brandCoral/10 w-16 h-16 rounded-full flex items-center justify-center text-brandCoral mb-6">
                                    {service.icon}
                                </div>
                                <h3 className="text-xl font-heading font-bold text-charcoal mb-3">{service.title}</h3>
                                <p className="text-charcoal/70 leading-relaxed">{service.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Service Tier Comparison */}
                <section className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-charcoal mb-4">
                            Choose Your Tier
                        </h2>
                        <p className="text-charcoal/70 max-w-2xl mx-auto">
                            Compare our service tiers and find the perfect fit for your lifestyle
                        </p>
                    </div>

                    {/* Desktop Table */}
                    <div className="hidden lg:block">
                        <CompareTable
                            items={tiers.map(tier => ({
                                name: tier.name,
                                price: tier.price,
                                ...tier.features
                            }))}
                            features={Object.keys(tiers[0].features).map(key => ({
                                label: key,
                                key: key
                            }))}
                            onSelect={(item) => alert(`Selected ${item.name} tier`)}
                        />
                    </div>

                    {/* Mobile Cards */}
                    <div className="lg:hidden space-y-6">
                        {tiers.map((tier) => (
                            <div key={tier.name} className={`border-2 ${tier.borderColor} ${tier.color} rounded-2xl p-6 relative`}>
                                {tier.popular && (
                                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brandCoral text-white px-3 py-1 rounded-full text-xs font-medium">
                                        Most Popular
                                    </span>
                                )}
                                <h3 className="text-2xl font-heading font-bold text-charcoal mb-2">{tier.name}</h3>
                                <div className="text-3xl font-bold text-brandCoral mb-1">{tier.price}<span className="text-sm text-gray-500">/mo</span></div>
                                <div className="space-y-3 my-6">
                                    {Object.entries(tier.features).map(([feature, value]) => (
                                        <div key={feature} className="flex justify-between text-sm">
                                            <span className="text-charcoal/70">{feature}</span>
                                            <span className="font-medium text-charcoal">{value}</span>
                                        </div>
                                    ))}
                                </div>
                                <button className={`w-full py-3 rounded-full font-medium transition-colors ${tier.popular
                                    ? 'bg-brandCoral text-white hover:bg-opacity-90'
                                    : 'border-2 border-charcoal text-charcoal hover:bg-charcoal hover:text-white'
                                    }`}>
                                    Select {tier.name}
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Add-ons */}
                <section className="mb-20 bg-mutedSand/20 -mx-4 md:mx-0 md:rounded-3xl p-8 md:p-12">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-charcoal mb-4">
                            Premium Add-Ons
                        </h2>
                        <p className="text-charcoal/70 max-w-2xl mx-auto">
                            Enhance your experience with our optional premium services
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {addOns.map((addon, index) => (
                            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-shadow">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-lg font-heading font-bold text-charcoal">{addon.name}</h3>
                                    <span className="bg-brandCoral/10 text-brandCoral px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ml-2">
                                        {addon.price}
                                    </span>
                                </div>
                                <p className="text-charcoal/70 text-sm mb-4">{addon.description}</p>
                                <button className="w-full border border-brandCoral text-brandCoral py-2 rounded-lg font-medium hover:bg-brandCoral hover:text-white transition-colors text-sm">
                                    Add to Package
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Service Standards */}
                <section className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-charcoal mb-4">
                            Our Service Standards
                        </h2>
                        <p className="text-charcoal/70 max-w-2xl mx-auto">
                            Quality and transparency in everything we do
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white border border-gray-200 p-6 rounded-2xl">
                            <h3 className="text-xl font-heading font-bold text-charcoal mb-4">Response SLA</h3>
                            <ul className="space-y-2 text-charcoal/70">
                                <li className="flex items-start gap-2">
                                    <FiCheck className="text-green-500 mt-1 flex-shrink-0" />
                                    <span>Emergency: 30 minutes</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FiCheck className="text-green-500 mt-1 flex-shrink-0" />
                                    <span>Maintenance: 2-4 hours</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FiCheck className="text-green-500 mt-1 flex-shrink-0" />
                                    <span>Requests: 24 hours</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-white border border-gray-200 p-6 rounded-2xl">
                            <h3 className="text-xl font-heading font-bold text-charcoal mb-4">Privacy Measures</h3>
                            <ul className="space-y-2 text-charcoal/70">
                                <li className="flex items-start gap-2">
                                    <FiCheck className="text-green-500 mt-1 flex-shrink-0" />
                                    <span>No CCTV in private areas</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FiCheck className="text-green-500 mt-1 flex-shrink-0" />
                                    <span>Knock before entry policy</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FiCheck className="text-green-500 mt-1 flex-shrink-0" />
                                    <span>Data encrypted and secure</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-white border border-gray-200 p-6 rounded-2xl">
                            <h3 className="text-xl font-heading font-bold text-charcoal mb-4">Sample Menu</h3>
                            <ul className="space-y-2 text-charcoal/70 text-sm">
                                <li><strong>Breakfast:</strong> Poha, Idli, Paratha, Eggs</li>
                                <li><strong>Lunch:</strong> Dal, Sabzi, Roti, Rice</li>
                                <li><strong>Dinner:</strong> Paneer, Chicken, Salad</li>
                                <li className="text-xs italic">Menu rotates weekly with seasonal items</li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* CTAs */}
                <section className="text-center bg-gradient-to-r from-brandCoral to-pink-400 text-white rounded-3xl p-12">
                    <h2 className="text-3xl font-heading font-bold mb-6">Ready to Customize Your Experience?</h2>
                    <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                        Build your perfect package with our flexible service options
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-white text-brandCoral px-8 py-4 rounded-full font-medium hover:bg-opacity-90 transition-transform hover:scale-105 shadow-lg">
                            View Service Menu
                        </button>
                        <button className="border-2 border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-brandCoral transition-colors">
                            Customize Package
                        </button>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Services;
