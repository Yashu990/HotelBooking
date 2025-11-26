import React from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin, FiUsers, FiClock } from 'react-icons/fi';
import { Card, Badge } from '../ui';

const LocationCard = ({ location, onHover, isHighlighted }) => {
    return (
        <Link
            to={location.status === 'active' ? `/locations/${location.id}` : '#'}
            onMouseEnter={() => onHover && onHover(location.id)}
            onMouseLeave={() => onHover && onHover(null)}
            className="block h-full"
        >
            <Card
                hover
                className={`h-full flex flex-col border-2 ${isHighlighted ? 'border-brandCoral' : 'border-transparent'} ${location.status === 'coming-soon' ? 'opacity-75' : ''}`}
            >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                    <img
                        src={location.thumbnail}
                        alt={location.name}
                        className="w-full h-full object-cover"
                    />
                    {location.status === 'coming-soon' && (
                        <div className="absolute top-4 left-4">
                            <Badge variant="neutral" className="bg-charcoal/90 text-white border-none">
                                Coming Soon
                            </Badge>
                        </div>
                    )}
                    <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur px-3 py-1 rounded-full">
                        <span className="text-sm font-bold text-charcoal">₹{location.avgRent.toLocaleString()}</span>
                        <span className="text-xs text-gray-500">/mo avg</span>
                    </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-grow">
                    <div className="mb-3">
                        <h3 className="text-xl font-heading font-bold text-charcoal flex items-center gap-2 mb-1">
                            {location.name}
                            {location.status === 'active' && location.unitsAvailable > 0 && (
                                <Badge variant="success" className="font-normal">
                                    {location.unitsAvailable} available
                                </Badge>
                            )}
                        </h3>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                            <FiMapPin className="text-brandCoral" />
                            {location.city}
                        </p>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-charcoal/80 mb-4 line-clamp-2 flex-grow">{location.description}</p>

                    {/* Landmarks */}
                    <div className="mb-4">
                        <p className="text-xs text-gray-500 mb-2 font-medium">Nearby</p>
                        <div className="flex flex-wrap gap-2">
                            {location.landmarks.slice(0, 3).map((landmark, i) => (
                                <Badge key={i} variant="neutral" className="bg-mutedSand text-charcoal/70">
                                    {landmark}
                                </Badge>
                            ))}
                        </div>
                    </div>

                    {/* Footer Info */}
                    <div className="flex items-center justify-between text-xs text-gray-600 pt-4 border-t border-gray-100 mt-auto">
                        <div className="flex items-center gap-1">
                            <FiUsers />
                            <span>{location.residentProfile.split(',')[0]}</span>
                        </div>
                        {location.commuteTime && (
                            <div className="flex items-center gap-1">
                                <FiClock />
                                <span>{Object.values(location.commuteTime)[0]}</span>
                            </div>
                        )}
                    </div>
                </div>
            </Card>
        </Link>
    );
};

export default LocationCard;
