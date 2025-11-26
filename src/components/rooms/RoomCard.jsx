import React from 'react';
import { Link } from 'react-router-dom';
import { FiCheck } from 'react-icons/fi';
import { Card, Carousel, Badge, Button } from '../ui';

const RoomCard = ({ room }) => {
    return (
        <Card hover className="h-full flex flex-col border-gray-100">
            {/* Image Carousel */}
            <div className="relative h-56">
                <Carousel
                    images={room.images}
                    showThumbnails={false}
                    lightbox={false}
                    className="h-full"
                />

                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1 rounded-full shadow-md z-10">
                    <span className="text-lg font-bold text-brandCoral">₹{room.price.toLocaleString()}</span>
                    <span className="text-xs text-gray-500 font-normal">/mo</span>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow">
                <div className="mb-3">
                    <h3 className="text-xl font-heading font-bold text-charcoal mb-1">{room.name}</h3>
                    <p className="text-sm text-gray-500">{room.location}</p>
                </div>

                {/* Features */}
                <ul className="space-y-2 mb-6 flex-grow">
                    {room.shortFeatures.slice(0, 3).map((feature, i) => (
                        <li key={i} className="flex items-center text-sm text-gray-600">
                            <FiCheck className="text-green-500 mr-2 flex-shrink-0" />
                            {feature}
                        </li>
                    ))}
                </ul>

                {/* CTAs */}
                <div className="flex gap-3 mt-auto">
                    <Link to={`/rooms/${room.id}`} className="flex-1">
                        <Button variant="primary" className="w-full text-sm">
                            View Details
                        </Button>
                    </Link>
                    <Button variant="outline" className="flex-1 text-sm border-charcoal text-charcoal hover:bg-charcoal hover:text-white">
                        Schedule Visit
                    </Button>
                </div>
            </div>
        </Card>
    );
};

export default RoomCard;
