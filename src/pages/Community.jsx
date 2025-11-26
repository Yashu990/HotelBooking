import React, { useState } from 'react';
import { FiCalendar, FiMapPin, FiUsers, FiX, FiClock } from 'react-icons/fi';
import { eventsData, residentStories, communityStats } from '../data/communityData';
import { EventCard } from '../components/complex';

const Community = () => {
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [selectedStory, setSelectedStory] = useState(null);
    const [filter, setFilter] = useState('all');

    const filteredEvents = filter === 'all'
        ? eventsData
        : eventsData.filter(event => event.type === filter);

    const eventTypes = ['all', ...new Set(eventsData.map(e => e.type))];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <div className="bg-gradient-to-br from-brandCoral via-pink-400 to-purple-400 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Life at StayZah</h1>
                    <p className="text-xl opacity-90 max-w-2xl mx-auto">
                        Where connections are made, skills are built, and sisterhood thrives
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                {/* Events Section */}
                <section className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-charcoal mb-4">Upcoming Events</h2>
                        <p className="text-charcoal/70 max-w-2xl mx-auto">
                            Join us for workshops, wellness sessions, social gatherings, and more!
                        </p>
                    </div>

                    {/* Event Type Filter */}
                    <div className="flex flex-wrap gap-3 justify-center mb-8">
                        {eventTypes.map(type => (
                            <button
                                key={type}
                                onClick={() => setFilter(type)}
                                className={`px-6 py-2 rounded-full font-medium capitalize transition-colors ${filter === type
                                    ? 'bg-brandCoral text-white'
                                    : 'bg-mutedSand text-charcoal hover:bg-brandCoral/20'
                                    }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>

                    {/* Events Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredEvents.map(event => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                </section>

                {/* Resident Stories */}
                <section className="mb-20 bg-mutedSand/20 -mx-4 md:mx-0 md:rounded-3xl p-8 md:p-12">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-charcoal mb-4">Resident Stories</h2>
                        <p className="text-charcoal/70 max-w-2xl mx-auto">
                            Hear from the amazing women who call StayZah home
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {residentStories.map(story => (
                            <div
                                key={story.id}
                                onClick={() => setSelectedStory(story)}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer"
                            >
                                <div className="relative h-64">
                                    <img src={story.image} alt={story.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-lg font-heading font-bold text-charcoal mb-1">{story.name}</h3>
                                    <p className="text-sm text-brandCoral mb-1">{story.role}</p>
                                    <p className="text-xs text-gray-500 mb-4">{story.location}</p>
                                    <p className="text-charcoal/80 italic line-clamp-3">"{story.quote}"</p>
                                    <button className="mt-4 text-brandCoral font-medium text-sm hover:underline">
                                        Read Full Story →
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Community Stats */}
                <section className="mb-20">
                    <div className="bg-gradient-to-r from-charcoal to-gray-800 text-white rounded-3xl p-12">
                        <h2 className="text-3xl font-heading font-bold text-center mb-12">Our Community Impact</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {communityStats.map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-4xl md:text-5xl font-heading font-bold text-brandCoral mb-2">
                                        {stat.value}
                                    </div>
                                    <div className="text-sm md:text-base opacity-80">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTAs */}
                <section className="text-center">
                    <h2 className="text-3xl font-heading font-bold text-charcoal mb-6">Ready to Join?</h2>
                    <p className="text-charcoal/70 mb-8 max-w-2xl mx-auto">
                        Become part of a community that celebrates, supports, and empowers women
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-brandCoral text-white px-8 py-4 rounded-full font-medium hover:bg-opacity-90 transition-transform hover:scale-105 shadow-lg">
                            Join the Sisterhood
                        </button>
                        <button className="border-2 border-charcoal text-charcoal px-8 py-4 rounded-full font-medium hover:bg-charcoal hover:text-white transition-colors">
                            Meet Our Residents
                        </button>
                    </div>
                </section>
            </div>

            {/* Event Detail Modal */}
            {selectedEvent && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="relative h-64">
                            <img src={selectedEvent.image} alt={selectedEvent.title} className="w-full h-full object-cover" />
                            <button
                                onClick={() => setSelectedEvent(null)}
                                className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2 rounded-full hover:bg-white"
                            >
                                <FiX className="text-charcoal" />
                            </button>
                            <div className="absolute bottom-4 left-4 bg-brandCoral text-white px-3 py-1 rounded-full text-sm font-medium">
                                {selectedEvent.type}
                            </div>
                        </div>
                        <div className="p-8">
                            <h2 className="text-3xl font-heading font-bold text-charcoal mb-4">{selectedEvent.title}</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                <div className="flex items-center gap-3 bg-mutedSand/30 p-3 rounded-lg">
                                    <FiCalendar className="text-brandCoral text-xl" />
                                    <div>
                                        <p className="text-xs text-gray-500">Date & Time</p>
                                        <p className="font-medium text-charcoal">{new Date(selectedEvent.date).toLocaleDateString()}</p>
                                        <p className="text-sm text-gray-600">{selectedEvent.time}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 bg-mutedSand/30 p-3 rounded-lg">
                                    <FiMapPin className="text-brandCoral text-xl" />
                                    <div>
                                        <p className="text-xs text-gray-500">Location</p>
                                        <p className="font-medium text-charcoal">{selectedEvent.location}</p>
                                    </div>
                                </div>
                            </div>

                            <p className="text-charcoal/80 mb-6">{selectedEvent.description}</p>

                            <div className="bg-green-50 border border-green-200 p-4 rounded-lg mb-6">
                                <p className="text-green-700 font-medium">
                                    <FiUsers className="inline mr-2" />
                                    {selectedEvent.spotsLeft} spots remaining
                                </p>
                            </div>

                            <button
                                onClick={() => {
                                    alert('RSVP submitted! You will receive a confirmation email.');
                                    setSelectedEvent(null);
                                }}
                                className="w-full bg-brandCoral text-white py-3 rounded-full font-medium hover:bg-opacity-90 transition-colors"
                            >
                                Confirm RSVP
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Story Detail Modal */}
            {selectedStory && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="relative h-80">
                            <img src={selectedStory.image} alt={selectedStory.name} className="w-full h-full object-cover" />
                            <button
                                onClick={() => setSelectedStory(null)}
                                className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2 rounded-full hover:bg-white"
                            >
                                <FiX className="text-charcoal" />
                            </button>
                        </div>
                        <div className="p-8">
                            <h2 className="text-3xl font-heading font-bold text-charcoal mb-2">{selectedStory.name}</h2>
                            <p className="text-lg text-brandCoral mb-1">{selectedStory.role}</p>
                            <p className="text-sm text-gray-500 mb-6 flex items-center gap-1">
                                <FiMapPin className="text-brandCoral" />
                                {selectedStory.location}
                            </p>

                            <blockquote className="bg-softRose/30 border-l-4 border-brandCoral p-4 rounded-r-lg mb-6 italic">
                                "{selectedStory.quote}"
                            </blockquote>

                            <p className="text-charcoal/80 leading-relaxed">{selectedStory.story}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Community;
