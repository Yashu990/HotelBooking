import React from 'react';
import { FiCheck, FiArrowRight } from 'react-icons/fi';

const FeaturedRooms = () => {
    const rooms = [
        {
            id: 1,
            name: 'Premium Single',
            price: '₹25,000',
            image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80',
            features: ['Private Balcony', 'En-suite Washroom', 'Work Desk'],
        },
        {
            id: 2,
            name: 'Smart Double',
            price: '₹18,000',
            image: 'https://images.unsplash.com/photo-1522771753035-4850d32f5f42?auto=format&fit=crop&w=800&q=80',
            features: ['Shared Washroom', 'Twin Beds', 'Large Wardrobe'],
        },
        {
            id: 3,
            name: 'Luxe Studio',
            price: '₹32,000',
            image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
            features: ['Kitchenette', 'King Size Bed', 'Smart TV'],
        },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-charcoal mb-4">Curated Living Spaces</h2>
                    <p className="text-charcoal/70 max-w-2xl mx-auto">Thoughtfully designed rooms that blend privacy with community. Choose the space that fits your lifestyle.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {rooms.map((room) => (
                        <div key={room.id} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                            <div className="relative h-64 overflow-hidden">
                                <img src={room.image} alt={room.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-brandCoral shadow-sm">
                                    {room.price}<span className="text-xs text-gray-500 font-normal">/mo</span>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-heading font-bold text-charcoal mb-4">{room.name}</h3>
                                <ul className="space-y-2 mb-6">
                                    {room.features.map((feature, i) => (
                                        <li key={i} className="flex items-center text-sm text-gray-600">
                                            <FiCheck className="text-green-500 mr-2" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <div className="flex gap-3">
                                    <button className="flex-1 bg-brandCoral text-white py-2 rounded-lg font-medium hover:bg-opacity-90 transition-colors">Book Now</button>
                                    <button className="flex-1 border border-charcoal text-charcoal py-2 rounded-lg font-medium hover:bg-charcoal hover:text-white transition-colors">Details</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <button className="inline-flex items-center text-brandCoral font-bold hover:underline text-lg">
                        View all room types <FiArrowRight className="ml-2" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FeaturedRooms;
