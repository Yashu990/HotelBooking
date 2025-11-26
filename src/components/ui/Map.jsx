import React from 'react';
import { FiMapPin } from 'react-icons/fi';

const Map = ({ locations = [], center, zoom = 12, className = '', onMarkerClick }) => {
    // This is a placeholder for a real map integration (e.g., Google Maps, Leaflet)
    // For now, it renders a static representation with interactive pins

    return (
        <div className={`relative bg-gray-100 rounded-2xl overflow-hidden ${className}`}>
            {/* Map Background Pattern */}
            <div className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage: 'radial-gradient(#9ca3af 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                }}
            />

            <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-medium pointer-events-none">
                Interactive Map Placeholder
            </div>

            {/* Pins */}
            {locations.map((location) => (
                <div
                    key={location.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                    style={{
                        left: `${location.coordinates?.x || 50}%`,
                        top: `${location.coordinates?.y || 50}%`,
                    }}
                    onClick={() => onMarkerClick && onMarkerClick(location)}
                >
                    <div className="relative">
                        <FiMapPin
                            className={`w-8 h-8 ${location.active ? 'text-brandCoral scale-125' : 'text-charcoal'} transition-all duration-300 drop-shadow-md`}
                            fill="currentColor"
                        />
                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-white rounded-lg shadow-lg text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                            {location.name}
                            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-white" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Map;
