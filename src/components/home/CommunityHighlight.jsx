import React from 'react';

const CommunityHighlight = () => {
    return (
        <section className="py-20 bg-softRose/20">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="md:w-1/2">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-charcoal mb-6">Life at StayZah</h2>
                        <p className="text-lg text-charcoal/80 mb-8">
                            It's not just about where you stay, but who you stay with. Join a community of inspiring women.
                        </p>
                        <div className="bg-white p-6 rounded-xl shadow-md relative">
                            <p className="text-charcoal/80 italic mb-4">
                                "Moving to a new city was daunting, but StayZah gave me an instant family. The weekend workshops are my favorite!"
                            </p>
                            <div className="flex items-center gap-4">
                                <img src="https://i.pravatar.cc/150?img=5" alt="Resident" className="w-12 h-12 rounded-full" />
                                <div>
                                    <p className="font-bold text-charcoal">Priya Sharma</p>
                                    <p className="text-sm text-gray-500">Resident, Bangalore</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="md:w-1/2">
                        <div className="relative rounded-2xl overflow-hidden shadow-xl">
                            <img
                                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80"
                                alt="Community Event"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6">
                                <p className="text-white font-bold text-lg">Upcoming: Sunday Yoga & Brunch</p>
                                <p className="text-white/80 text-sm">Join us this weekend!</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CommunityHighlight;
