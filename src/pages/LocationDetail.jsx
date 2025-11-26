import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiMapPin, FiClock, FiX, FiCalendar, FiCheckCircle, FiNavigation } from 'react-icons/fi';
import { locationsData } from '../data/locationsData';

const LocationDetail = () => {
    const { id } = useParams();
    const location = locationsData.find(l => l.id === parseInt(id));
    const [selectedImage, setSelectedImage] = useState(0);
    const [showLightbox, setShowLightbox] = useState(false);
    const [showBookingModal, setShowBookingModal] = useState(false);

    if (!location) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-charcoal mb-4">Location not found</h1>
                    <Link to="/locations" className="text-brandCoral hover:underline">Back to Locations</Link>
                </div>
            </div>
        );
    }

    if (location.status === 'coming-soon') {
        return (
            <div className="min-h-screen bg-mutedSand/20">
                <div className="container mx-auto px-4 py-16">
                    <div className="max-w-2xl mx-auto text-center">
                        <img src={location.thumbnail} alt={location.name} className="w-full h-96 object-cover rounded-2xl mb-8" />
                        <h1 className="text-4xl font-heading font-bold text-charcoal mb-4">{location.name}</h1>
                        <p className="text-xl text-charcoal/80 mb-6">{location.description}</p>
                        <div className="bg-white p-8 rounded-2xl shadow-sm">
                            <p className="text-lg font-medium text-charcoal mb-4">Coming Soon - Q1 2026</p>
                            <button className="bg-brandCoral text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90">
                                Register Interest
                            </button>
                        </div>
                        <Link to="/locations" className="inline-block mt-6 text-brandCoral hover:underline">← Back to Locations</Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            <div className="container mx-auto px-4 py-8">
                {/* Breadcrumb */}
                <div className="text-sm text-gray-500 mb-6">
                    <Link to="/" className="hover:text-brandCoral">Home</Link> /
                    <Link to="/locations" className="hover:text-brandCoral"> Locations</Link> /
                    <span className="text-charcoal font-medium"> {location.name}</span>
                </div>

                {/* Gallery */}
                <div className="grid grid-cols-4 gap-4 mb-8">
                    <div
                        className="col-span-4 md:col-span-2 md:row-span-2 h-96 rounded-2xl overflow-hidden cursor-pointer"
                        onClick={() => { setSelectedImage(0); setShowLightbox(true); }}
                    >
                        <img src={location.images[0]} alt={location.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                    </div>
                    {location.images.slice(1).map((img, index) => (
                        <div
                            key={index}
                            className="col-span-2 md:col-span-1 h-48 rounded-2xl overflow-hidden cursor-pointer"
                            onClick={() => { setSelectedImage(index + 1); setShowLightbox(true); }}
                        >
                            <img src={img} alt={`${location.name} ${index + 2}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Header */}
                        <div>
                            <h1 className="text-3xl md:text-4xl font-heading font-bold text-charcoal mb-2">{location.name}</h1>
                            <p className="text-lg text-gray-600 flex items-center gap-2 mb-4">
                                <FiMapPin className="text-brandCoral" />
                                {location.address}
                            </p>
                            <p className="text-charcoal/80">{location.description}</p>
                        </div>

                        {/* Neighborhood Highlights */}
                        <div>
                            <h2 className="text-2xl font-heading font-bold text-charcoal mb-4">Neighborhood Highlights</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {location.highlights.map((highlight, index) => (
                                    <div key={index} className="flex items-start gap-3 bg-mutedSand/30 p-4 rounded-xl">
                                        <FiCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                                        <p className="text-charcoal/80">{highlight}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Nearby Landmarks */}
                        <div>
                            <h2 className="text-2xl font-heading font-bold text-charcoal mb-4">Nearby Landmarks</h2>
                            <div className="flex flex-wrap gap-3">
                                {location.landmarks.map((landmark, index) => (
                                    <div key={index} className="bg-white border border-gray-200 px-4 py-2 rounded-full text-charcoal/80 flex items-center gap-2">
                                        <FiMapPin className="text-brandCoral" />
                                        {landmark}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Public Transport */}
                        <div>
                            <h2 className="text-2xl font-heading font-bold text-charcoal mb-4 flex items-center gap-2">
                                <FiNavigation className="text-brandCoral" />
                                Public Transport
                            </h2>
                            <div className="space-y-2">
                                {location.publicTransport.map((transport, index) => (
                                    <div key={index} className="flex items-center gap-3 text-charcoal/80">
                                        <div className="w-2 h-2 bg-brandCoral rounded-full"></div>
                                        {transport}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Commute Times */}
                        <div>
                            <h2 className="text-2xl font-heading font-bold text-charcoal mb-4 flex items-center gap-2">
                                <FiClock className="text-brandCoral" />
                                Commute Times
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {Object.entries(location.commuteTime).map(([destination, time]) => (
                                    <div key={destination} className="bg-mutedSand/30 p-4 rounded-xl text-center">
                                        <p className="text-sm text-gray-600 mb-1">To {destination}</p>
                                        <p className="text-2xl font-bold text-charcoal">{time}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Resident Profile */}
                        <div className="bg-softRose/30 p-6 rounded-2xl">
                            <h3 className="text-lg font-bold text-charcoal mb-2">Typical Residents</h3>
                            <p className="text-charcoal/80">{location.residentProfile}</p>
                        </div>
                    </div>

                    {/* Sidebar - Booking Card */}
                    <div className="lg:col-span-1">
                        <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 sticky top-24">
                            <div className="mb-6">
                                <p className="text-sm text-gray-600 mb-2">Average Rent</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-3xl font-bold text-brandCoral">₹{location.avgRent.toLocaleString()}</span>
                                    <span className="text-gray-500">/month</span>
                                </div>
                            </div>

                            <div className="mb-6 p-4 bg-mutedSand/20 rounded-xl">
                                <p className="text-sm text-gray-600 mb-1">Availability</p>
                                <p className="text-lg font-bold text-charcoal">
                                    {location.unitsAvailable} {location.unitsAvailable === 1 ? 'unit' : 'units'} available
                                </p>
                            </div>

                            <div className="space-y-3">
                                <button
                                    onClick={() => setShowBookingModal(true)}
                                    className="w-full bg-brandCoral text-white py-3 rounded-full font-medium hover:bg-opacity-90 transition-colors flex items-center justify-center gap-2"
                                >
                                    <FiCalendar /> Schedule Visit
                                </button>
                                <Link
                                    to="/rooms"
                                    className="block w-full border-2 border-charcoal text-charcoal py-3 rounded-full font-medium hover:bg-charcoal hover:text-white transition-colors text-center"
                                >
                                    View Available Rooms
                                </Link>
                            </div>

                            <div className="mt-6 pt-6 border-t border-gray-200 text-center text-sm text-gray-600">
                                <p>Questions? <a href="#" className="text-brandCoral hover:underline">Contact us</a></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Lightbox */}
            {showLightbox && (
                <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
                    <button
                        onClick={() => setShowLightbox(false)}
                        className="absolute top-4 right-4 text-white hover:text-brandCoral text-3xl"
                    >
                        <FiX />
                    </button>
                    <img
                        src={location.images[selectedImage]}
                        alt={location.name}
                        className="max-w-full max-h-[90vh] object-contain"
                    />
                </div>
            )}

            {/* Booking Modal */}
            {showBookingModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl p-8 max-w-md w-full">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold text-charcoal">Schedule a Visit</h3>
                            <button onClick={() => setShowBookingModal(false)} className="text-gray-400 hover:text-charcoal">
                                <FiX size={24} />
                            </button>
                        </div>
                        <p className="text-gray-600 mb-4">Visit {location.name} and see why it's perfect for you!</p>
                        <button
                            onClick={() => setShowBookingModal(false)}
                            className="w-full bg-brandCoral text-white py-3 rounded-full font-medium hover:bg-opacity-90"
                        >
                            Submit Request
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LocationDetail;
