import React from 'react';
import { FiMapPin, FiArrowRight } from 'react-icons/fi';

const LocationsPreview = () => {
    const locations = [
        { name: 'Green Park', city: 'New Delhi', spots: '3 spots left' },
        { name: 'Hauz Khas', city: 'New Delhi', spots: 'Full' },
        { name: 'Koramangala', city: 'Bangalore', spots: '5 spots left' },
        { name: 'Indiranagar', city: 'Bangalore', spots: '2 spots left' },
    ];

    return (
        <section className="py-20 bg-mutedSand">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-charcoal mb-4">Prime Locations</h2>
                        <p className="text-charcoal/70">Strategically located near business hubs and lifestyle centers.</p>
                    </div>
                    <button className="hidden md:flex items-center text-brandCoral font-bold hover:underline mt-4 md:mt-0">
                        View all locations <FiArrowRight className="ml-2" />
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Map Placeholder */}
                    <div className="bg-gray-200 rounded-2xl h-64 lg:h-auto min-h-[300px] flex items-center justify-center relative overflow-hidden group">
                        <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80" alt="Map" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-500" />
                        <button className="relative bg-white px-6 py-3 rounded-full shadow-lg font-bold text-charcoal hover:bg-brandCoral hover:text-white transition-colors">
                            View on Map
                        </button>
                    </div>

                    {/* Location Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {locations.map((loc, index) => (
                            <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-transparent hover:border-brandCoral/20">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="bg-softRose p-2 rounded-full text-brandCoral">
                                        <FiMapPin />
                                    </div>
                                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${loc.spots === 'Full' ? 'bg-gray-100 text-gray-500' : 'bg-green-100 text-green-600'}`}>
                                        {loc.spots}
                                    </span>
                                </div>
                                <h3 className="font-bold text-lg text-charcoal">{loc.name}</h3>
                                <p className="text-sm text-gray-500">{loc.city}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <button className="md:hidden flex items-center text-brandCoral font-bold hover:underline mt-8 mx-auto">
                    View all locations <FiArrowRight className="ml-2" />
                </button>
            </div>
        </section>
    );
};

export default LocationsPreview;
