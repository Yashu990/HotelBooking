import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiX, FiCheck, FiDownload, FiCalendar, FiMapPin, FiInfo } from 'react-icons/fi';
import { roomsData } from '../data/roomsData';
import { BookingStickyBar, BookingModal } from '../components/complex';
import { Carousel, Button, Badge } from '../components/ui';

const RoomDetail = () => {
    const { id } = useParams();
    const room = roomsData.find(r => r.id === parseInt(id));
    const [showBookingModal, setShowBookingModal] = useState(false);
    const [showPriceTooltip, setShowPriceTooltip] = useState(false);

    if (!room) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-charcoal mb-4">Room not found</h1>
                    <Link to="/rooms" className="text-brandCoral hover:underline">Back to Rooms</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Sticky Booking Bar */}
            <BookingStickyBar
                price={room.price}
                isVisible={true}
                onScheduleVisit={() => setShowBookingModal(true)}
                onApplyNow={() => { }}
            />

            <div className="container mx-auto px-4 py-8">
                {/* Breadcrumb */}
                <div className="text-sm text-gray-500 mb-6">
                    <Link to="/" className="hover:text-brandCoral">Home</Link> /
                    <Link to="/rooms" className="hover:text-brandCoral"> Rooms</Link> /
                    <span className="text-charcoal font-medium"> {room.name}</span>
                </div>

                {/* Gallery */}
                <div className="mb-8 h-96 md:h-[500px]">
                    <Carousel
                        images={room.images}
                        showThumbnails={true}
                        lightbox={true}
                        className="h-full"
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Header */}
                        <div>
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h1 className="text-3xl md:text-4xl font-heading font-bold text-charcoal mb-2">{room.name}</h1>
                                    <p className="text-lg text-gray-600 flex items-center gap-2">
                                        <FiMapPin className="text-brandCoral" />
                                        {room.location}
                                    </p>
                                </div>
                                <button className="text-gray-400 hover:text-brandCoral">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </button>
                            </div>

                            <div className="flex items-center gap-4 mt-4">
                                <Badge variant="primary" className="text-sm">{room.type} Room</Badge>
                                <span className="text-sm text-gray-600">Available from {new Date(room.availableFrom).toLocaleDateString()}</span>
                            </div>
                        </div>

                        {/* What's Included */}
                        <div className="bg-mutedSand/30 p-6 rounded-2xl">
                            <h2 className="text-2xl font-heading font-bold text-charcoal mb-4">What's Included</h2>
                            <p className="text-charcoal/80">{room.included}</p>
                        </div>

                        {/* Amenities */}
                        <div>
                            <h2 className="text-2xl font-heading font-bold text-charcoal mb-4">Amenities</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {room.amenities.map((amenity, index) => (
                                    <div key={index} className="flex items-center gap-2 text-charcoal/80">
                                        <FiCheck className="text-green-500" />
                                        {amenity}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Rules */}
                        <div>
                            <h2 className="text-2xl font-heading font-bold text-charcoal mb-4">House Rules</h2>
                            <ul className="space-y-2">
                                {room.rules.map((rule, index) => (
                                    <li key={index} className="flex items-start gap-2 text-charcoal/80">
                                        <FiInfo className="text-brandCoral mt-1 flex-shrink-0" />
                                        {rule}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Cancellation Policy */}
                        <div>
                            <h2 className="text-2xl font-heading font-bold text-charcoal mb-4">Cancellation Policy</h2>
                            <p className="text-charcoal/80">{room.cancellationPolicy}</p>
                        </div>
                    </div>

                    {/* Sidebar - Booking Card */}
                    <div className="lg:col-span-1">
                        <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 sticky top-36">
                            {/* Price */}
                            <div className="mb-6 relative">
                                <div className="flex items-baseline gap-2">
                                    <span className="text-3xl font-bold text-brandCoral">₹{room.price.toLocaleString()}</span>
                                    <span className="text-gray-500">/month</span>
                                    <button
                                        className="ml-2 text-gray-400 hover:text-brandCoral"
                                        onMouseEnter={() => setShowPriceTooltip(true)}
                                        onMouseLeave={() => setShowPriceTooltip(false)}
                                    >
                                        <FiInfo />
                                    </button>
                                </div>
                                {showPriceTooltip && (
                                    <div className="absolute top-8 left-0 bg-charcoal text-white p-3 rounded-lg text-sm w-64 z-10 shadow-xl">
                                        <p className="mb-2 font-bold">Price Breakdown:</p>
                                        <p>Monthly Rent: ₹{room.price.toLocaleString()}</p>
                                        <p>Security Deposit: ₹{room.deposit.toLocaleString()} (refundable)</p>
                                        <p className="mt-2 text-xs opacity-80">Deposit refunded within 15-30 days after move-out</p>
                                    </div>
                                )}
                                <p className="text-sm text-gray-600 mt-1">Security deposit: ₹{room.deposit.toLocaleString()}</p>
                            </div>

                            {/* CTAs */}
                            <div className="space-y-3">
                                <Button
                                    variant="primary"
                                    className="w-full"
                                    onClick={() => setShowBookingModal(true)}
                                    leftIcon={<FiCalendar />}
                                >
                                    Schedule Visit
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full border-charcoal text-charcoal hover:bg-charcoal hover:text-white"
                                    leftIcon={<FiDownload />}
                                >
                                    Download Brochure
                                </Button>
                                <Button
                                    variant="secondary"
                                    className="w-full"
                                >
                                    Apply Now
                                </Button>
                            </div>

                            <div className="mt-6 pt-6 border-t border-gray-200 text-center text-sm text-gray-600">
                                <p>Have questions? <a href="#" className="text-brandCoral hover:underline">Contact us</a></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Booking Modal */}
            <BookingModal
                isOpen={showBookingModal}
                onClose={() => setShowBookingModal(false)}
                room={room}
            />
        </div>
    );
};

export default RoomDetail;
