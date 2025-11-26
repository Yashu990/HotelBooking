import React, { useState } from 'react';
import { Modal, Input, Select, Button } from '../ui';

const BookingModal = ({ isOpen, onClose, room, location }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        location: location?.name || '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle submission logic here
        console.log('Booking submitted:', formData);
        onClose();
        alert('Booking request sent! We will contact you shortly.');
    };

    const footer = (
        <>
            <Button variant="ghost" onClick={onClose}>Cancel</Button>
            <Button variant="primary" onClick={handleSubmit}>Confirm Booking</Button>
        </>
    );

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Schedule a Visit"
            footer={footer}
        >
            <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="bg-mutedSand/30 p-4 rounded-lg mb-4">
                    <p className="text-sm text-gray-600">You are booking a visit for:</p>
                    <p className="font-bold text-charcoal">{room ? room.name : location?.name || 'StayZah Property'}</p>
                    {location && <p className="text-xs text-gray-500">{location.address}</p>}
                </div>

                <Input
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    required
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="jane@example.com"
                        required
                    />
                    <Input
                        label="Phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        required
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Preferred Date"
                        name="date"
                        type="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                    />
                    <Select
                        label="Preferred Time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        options={[
                            { value: 'morning', label: 'Morning (10 AM - 12 PM)' },
                            { value: 'afternoon', label: 'Afternoon (12 PM - 4 PM)' },
                            { value: 'evening', label: 'Evening (4 PM - 7 PM)' },
                        ]}
                        required
                    />
                </div>
            </form>
        </Modal>
    );
};

export default BookingModal;
