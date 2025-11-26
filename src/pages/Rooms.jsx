import React, { useState, useMemo } from 'react';
import { FiSliders } from 'react-icons/fi';
import RoomCard from '../components/rooms/RoomCard';
import { roomsData, getCities, getRoomTypes } from '../data/roomsData';

const Rooms = () => {
    const [filters, setFilters] = useState({
        city: '',
        roomType: '',
        minPrice: '',
        maxPrice: '',
    });
    const [sortBy, setSortBy] = useState('popular');
    const [showFilters, setShowFilters] = useState(false);

    const cities = getCities();
    const roomTypes = getRoomTypes();

    // Filter and sort rooms
    const filteredRooms = useMemo(() => {
        let result = [...roomsData];

        // Apply filters
        if (filters.city) {
            result = result.filter(room => room.city === filters.city);
        }
        if (filters.roomType) {
            result = result.filter(room => room.type === filters.roomType);
        }
        if (filters.minPrice) {
            result = result.filter(room => room.price >= parseInt(filters.minPrice));
        }
        if (filters.maxPrice) {
            result = result.filter(room => room.price <= parseInt(filters.maxPrice));
        }

        // Apply sorting
        if (sortBy === 'price-low') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'newest') {
            result.reverse();
        }

        return result;
    }, [filters, sortBy]);

    const handleFilterChange = (filterName, value) => {
        setFilters(prev => ({ ...prev, [filterName]: value }));
    };

    const clearFilters = () => {
        setFilters({ city: '', roomType: '', minPrice: '', maxPrice: '' });
    };

    return (
        <div className="min-h-screen bg-mutedSand/20">
            {/* Header */}
            <div className="bg-gradient-to-r from-brandCoral to-pink-400 text-white py-16">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Find Your Perfect Room</h1>
                    <p className="text-lg opacity-90">Explore our curated selection of premium living spaces</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Filters Sidebar */}
                    <aside className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
                        <div className="bg-white rounded-2xl p-6 sticky top-24 shadow-sm">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-heading font-bold text-charcoal">Filters</h2>
                                <button
                                    onClick={clearFilters}
                                    className="text-sm text-brandCoral hover:underline"
                                >
                                    Clear All
                                </button>
                            </div>

                            <div className="space-y-6">
                                {/* City Filter */}
                                <div>
                                    <label className="block text-sm font-medium text-charcoal mb-2">City</label>
                                    <select
                                        value={filters.city}
                                        onChange={(e) => handleFilterChange('city', e.target.value)}
                                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brandCoral focus:border-transparent"
                                    >
                                        <option value="">All Cities</option>
                                        {cities.map(city => (
                                            <option key={city} value={city}>{city}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Room Type Filter */}
                                <div>
                                    <label className="block text-sm font-medium text-charcoal mb-2">Room Type</label>
                                    <select
                                        value={filters.roomType}
                                        onChange={(e) => handleFilterChange('roomType', e.target.value)}
                                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brandCoral focus:border-transparent"
                                    >
                                        <option value="">All Types</option>
                                        {roomTypes.map(type => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Price Range */}
                                <div>
                                    <label className="block text-sm font-medium text-charcoal mb-2">Price Range (₹/month)</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            type="number"
                                            placeholder="Min"
                                            value={filters.minPrice}
                                            onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                                            className="p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brandCoral focus:border-transparent"
                                        />
                                        <input
                                            type="number"
                                            placeholder="Max"
                                            value={filters.maxPrice}
                                            onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                                            className="p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brandCoral focus:border-transparent"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1">
                        {/* Sort and Filter Toggle */}
                        <div className="flex justify-between items-center mb-6">
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => setShowFilters(!showFilters)}
                                    className="lg:hidden flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200"
                                >
                                    <FiSliders /> Filters
                                </button>
                                <p className="text-gray-600">
                                    <span className="font-bold text-charcoal">{filteredRooms.length}</span> rooms available
                                </p>
                            </div>

                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="p-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-brandCoral focus:border-transparent"
                            >
                                <option value="popular">Popular</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="newest">Newest</option>
                            </select>
                        </div>

                        {/* Rooms Grid */}
                        {filteredRooms.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {filteredRooms.map(room => (
                                    <RoomCard key={room.id} room={room} />
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white rounded-2xl p-12 text-center">
                                <p className="text-gray-500 text-lg">No rooms found matching your filters.</p>
                                <button
                                    onClick={clearFilters}
                                    className="mt-4 text-brandCoral font-medium hover:underline"
                                >
                                    Clear filters and try again
                                </button>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Rooms;
