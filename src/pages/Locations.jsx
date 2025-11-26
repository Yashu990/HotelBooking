import React, { useState } from 'react';
import { FiMapPin } from 'react-icons/fi';
import LocationCard from '../components/locations/LocationCard';
import { locationsData } from '../data/locationsData';

const Locations = () => {
    const [hoveredLocation, setHoveredLocation] = useState(null);
    const [selectedCity, setSelectedCity] = useState('all');

    const cities = ['all', ...new Set(locationsData.map(loc => loc.city))];

    const filteredLocations = selectedCity === 'all'
        ? locationsData
        : locationsData.filter(loc => loc.city === selectedCity);

    const activeLocations = filteredLocations.filter(loc => loc.status === 'active');
    const comingSoonLocations = filteredLocations.filter(loc => loc.status === 'coming-soon');

    return (
        <div className="min-h-screen bg-mutedSand/20">
            {/* Header */}
            <div className="bg-gradient-to-r from-brandCoral to-pink-400 text-white py-16">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Our Locations</h1>
                    <p className="text-lg opacity-90">Strategically located across major cities for your convenience</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                {/* City Filter */}
                <div className="mb-8 flex gap-3 overflow-x-auto pb-2">
                    {cities.map(city => (
                        <button
                            key={city}
                            onClick={() => setSelectedCity(city)}
                            className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition-colors ${selectedCity === city
                                    ? 'bg-brandCoral text-white'
                                    : 'bg-white text-charcoal hover:bg-mutedSand'
                                }`}
                        >
                            {city === 'all' ? 'All Cities' : city}
                        </button>
                    ))}
                </div>

                {/* Map Placeholder */}
                <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm">
                    <h2 className="text-2xl font-heading font-bold text-charcoal mb-4 flex items-center gap-2">
                        <FiMapPin className="text-brandCoral" />
                        Interactive Map
                    </h2>
                    <div className="relative h-96 bg-gray-100 rounded-xl overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80"
                            alt="Map"
                            className="w-full h-full object-cover opacity-40"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="bg-white/90 backdrop-blur p-6 rounded-xl shadow-lg text-center">
                                <FiMapPin className="text-4xl text-brandCoral mx-auto mb-3" />
                                <p className="text-charcoal font-bold text-lg mb-2">Interactive Map View</p>
                                <p className="text-gray-600 text-sm">
                                    {hoveredLocation
                                        ? `Highlighting: ${locationsData.find(l => l.id === hoveredLocation)?.name}`
                                        : 'Hover over a location card to highlight on map'}
                                </p>
                            </div>
                        </div>

                        {/* Map Pins (Simple indicators) */}
                        {filteredLocations.map((location) => (
                            <div
                                key={location.id}
                                className={`absolute w-8 h-8 transform -translate-x-1/2 -translate-y-full transition-all duration-300 ${hoveredLocation === location.id ? 'scale-150 z-10' : 'scale-100'
                                    }`}
                                style={{
                                    left: `${((location.coordinates.lng - 77) / 0.2) * 100}%`,
                                    top: `${100 - ((location.coordinates.lat - 28.4) / 0.3) * 100}%`,
                                }}
                            >
                                <div className={`w-full h-full rounded-full ${hoveredLocation === location.id ? 'bg-brandCoral' : 'bg-charcoal'} flex items-center justify-center text-white shadow-lg`}>
                                    <FiMapPin className="text-sm" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Active Locations */}
                {activeLocations.length > 0 && (
                    <div className="mb-12">
                        <h2 className="text-3xl font-heading font-bold text-charcoal mb-6">
                            Available Now ({activeLocations.length})
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {activeLocations.map(location => (
                                <LocationCard
                                    key={location.id}
                                    location={location}
                                    onHover={setHoveredLocation}
                                    isHighlighted={hoveredLocation === location.id}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* Coming Soon Locations */}
                {comingSoonLocations.length > 0 && (
                    <div>
                        <h2 className="text-3xl font-heading font-bold text-charcoal mb-6">
                            Coming Soon
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {comingSoonLocations.map(location => (
                                <LocationCard
                                    key={location.id}
                                    location={location}
                                    onHover={setHoveredLocation}
                                    isHighlighted={hoveredLocation === location.id}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Locations;
