import React, { useState } from 'react';
import { FiCalendar, FiMapPin, FiUsers, FiClock } from 'react-icons/fi';
import { Card, Button, Badge, Modal } from '../ui';

const EventCard = ({ event, onRSVP }) => {
    const [showModal, setShowModal] = useState(false);

    const handleRSVP = () => {
        if (onRSVP) {
            onRSVP(event);
        } else {
            setShowModal(true);
        }
    };

    return (
        <>
            <Card hover className="h-full flex flex-col" onClick={() => setShowModal(true)}>
                <div className="relative h-48">
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                    <div className="absolute top-4 left-4">
                        <Badge variant="primary" className="bg-brandCoral text-white border-none">
                            {event.type}
                        </Badge>
                    </div>
                </div>

                <div className="p-5 flex flex-col flex-grow">
                    <h3 className="text-xl font-heading font-bold text-charcoal mb-3 line-clamp-1">{event.title}</h3>

                    <div className="space-y-2 text-sm text-gray-600 mb-4 flex-grow">
                        <div className="flex items-center gap-2">
                            <FiCalendar className="text-brandCoral flex-shrink-0" />
                            <span>{new Date(event.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FiClock className="text-brandCoral flex-shrink-0" />
                            <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FiMapPin className="text-brandCoral flex-shrink-0" />
                            <span className="line-clamp-1">{event.location}</span>
                        </div>
                    </div>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                        <span className="text-xs font-medium text-green-600 flex items-center gap-1">
                            <FiUsers /> {event.spotsLeft} spots left
                        </span>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleRSVP();
                            }}
                        >
                            RSVP
                        </Button>
                    </div>
                </div>
            </Card>

            {/* Internal Modal if no onRSVP prop provided */}
            {!onRSVP && (
                <Modal
                    isOpen={showModal}
                    onClose={() => setShowModal(false)}
                    title={event.title}
                    size="lg"
                    footer={
                        <Button variant="primary" onClick={() => { alert('RSVP Confirmed!'); setShowModal(false); }}>
                            Confirm RSVP
                        </Button>
                    }
                >
                    <div className="space-y-6">
                        <img src={event.image} alt={event.title} className="w-full h-64 object-cover rounded-xl" />

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 p-3 rounded-lg">
                                <p className="text-xs text-gray-500">Date & Time</p>
                                <p className="font-medium">{new Date(event.date).toLocaleDateString()} at {event.time}</p>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg">
                                <p className="text-xs text-gray-500">Location</p>
                                <p className="font-medium">{event.location}</p>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-bold text-charcoal mb-2">About Event</h4>
                            <p className="text-gray-600">{event.description}</p>
                        </div>
                    </div>
                </Modal>
            )}
        </>
    );
};

export default EventCard;
