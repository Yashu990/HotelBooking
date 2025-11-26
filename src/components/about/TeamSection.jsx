import React, { useState } from 'react';
import { FiLinkedin, FiMail } from 'react-icons/fi';

const TeamSection = () => {
    const [expandedBio, setExpandedBio] = useState(null);

    const team = [
        {
            name: 'Priya Mehta',
            role: 'Founder & CEO',
            image: 'https://i.pravatar.cc/300?img=5',
            bio: 'Priya founded StayZah after experiencing the challenges of safe housing firsthand. With 10+ years in real estate and hospitality, she is passionate about creating spaces where women can thrive.',
            linkedin: '#',
            email: 'priya@stayzah.com',
        },
        {
            name: 'Ananya Sharma',
            role: 'COO',
            image: 'https://i.pravatar.cc/300?img=9',
            bio: 'Ananya brings operational excellence to StayZah. Her background in scaling startups ensures every location runs smoothly and residents receive exceptional service.',
            linkedin: '#',
            email: 'ananya@stayzah.com',
        },
        {
            name: 'Kavya Reddy',
            role: 'Head of Community',
            image: 'https://i.pravatar.cc/300?img=16',
            bio: 'Kavya curates events and programs that foster meaningful connections. She believes in the power of community to transform lives.',
            linkedin: '#',
            email: 'kavya@stayzah.com',
        },
        {
            name: 'Neha Gupta',
            role: 'Head of Safety & Security',
            image: 'https://i.pravatar.cc/300?img=24',
            bio: 'Neha oversees all safety protocols and ensures every StayZah location meets the highest security standards. Your safety is her mission.',
            linkedin: '#',
            email: 'neha@stayzah.com',
        },
    ];

    return (
        <section className="py-20 bg-mutedSand/30">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-center text-charcoal mb-4">Meet Our Team</h2>
                <p className="text-center text-charcoal/70 mb-16 max-w-2xl mx-auto">
                    Passionate women building the future of co-living.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {team.map((member, index) => (
                        <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                            <div className="relative h-64 overflow-hidden">
                                <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-heading font-bold text-charcoal mb-1">{member.name}</h3>
                                <p className="text-sm text-brandCoral font-medium mb-4">{member.role}</p>

                                <div
                                    className={`text-sm text-charcoal/70 leading-relaxed mb-4 transition-all duration-300 ${expandedBio === index ? 'max-h-96' : 'max-h-20 overflow-hidden'}`}
                                >
                                    {member.bio}
                                </div>

                                <button
                                    onClick={() => setExpandedBio(expandedBio === index ? null : index)}
                                    className="text-brandCoral text-sm font-medium hover:underline mb-4"
                                >
                                    {expandedBio === index ? 'Show Less' : 'Read More'}
                                </button>

                                <div className="flex gap-3 pt-4 border-t border-gray-100">
                                    <a href={member.linkedin} className="text-charcoal hover:text-brandCoral transition-colors">
                                        <FiLinkedin size={20} />
                                    </a>
                                    <a href={`mailto:${member.email}`} className="text-charcoal hover:text-brandCoral transition-colors">
                                        <FiMail size={20} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="bg-brandCoral text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-colors">
                        Join Our Team
                    </button>
                    <button className="border-2 border-charcoal text-charcoal px-8 py-3 rounded-full font-medium hover:bg-charcoal hover:text-white transition-colors">
                        Contact Us
                    </button>
                </div>
            </div>
        </section>
    );
};

export default TeamSection;
