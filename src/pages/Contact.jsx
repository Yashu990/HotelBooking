import React from 'react';
import { FiMail, FiPhone, FiMapPin, FiInstagram, FiLinkedin, FiTwitter } from 'react-icons/fi';

const Contact = () => {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <div className="bg-mutedSand/30 py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold text-charcoal mb-4">Get in Touch</h1>
                    <p className="text-xl text-charcoal/70 max-w-2xl mx-auto">
                        Have questions? We'd love to hear from you.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div>
                        <h2 className="text-3xl font-heading font-bold text-charcoal mb-8">Contact Information</h2>

                        <div className="space-y-8 mb-12">
                            <div className="flex items-start gap-4">
                                <div className="bg-brandCoral/10 p-3 rounded-full text-brandCoral">
                                    <FiMapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-charcoal mb-1">Head Office</h3>
                                    <p className="text-charcoal/70">
                                        123, Green Park Main Road,<br />
                                        New Delhi - 110016
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-brandCoral/10 p-3 rounded-full text-brandCoral">
                                    <FiPhone size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-charcoal mb-1">Phone</h3>
                                    <p className="text-charcoal/70">+91 98765 43210</p>
                                    <p className="text-sm text-gray-500">Mon-Sat, 9am - 7pm</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-brandCoral/10 p-3 rounded-full text-brandCoral">
                                    <FiMail size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-charcoal mb-1">Email</h3>
                                    <p className="text-charcoal/70">hello@stayzah.com</p>
                                    <p className="text-charcoal/70">support@stayzah.com</p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-bold text-charcoal mb-4">Follow Us</h3>
                            <div className="flex gap-4">
                                <a href="#" className="bg-charcoal text-white p-3 rounded-full hover:bg-brandCoral transition-colors">
                                    <FiInstagram size={20} />
                                </a>
                                <a href="#" className="bg-charcoal text-white p-3 rounded-full hover:bg-brandCoral transition-colors">
                                    <FiLinkedin size={20} />
                                </a>
                                <a href="#" className="bg-charcoal text-white p-3 rounded-full hover:bg-brandCoral transition-colors">
                                    <FiTwitter size={20} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
                        <h2 className="text-2xl font-heading font-bold text-charcoal mb-6">Send us a Message</h2>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-charcoal mb-2">Name</label>
                                    <input type="text" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brandCoral focus:border-transparent" placeholder="Your Name" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-charcoal mb-2">Email</label>
                                    <input type="email" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brandCoral focus:border-transparent" placeholder="your@email.com" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">Subject</label>
                                <select className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brandCoral focus:border-transparent">
                                    <option>General Inquiry</option>
                                    <option>Booking Request</option>
                                    <option>Partnership</option>
                                    <option>Support</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">Message</label>
                                <textarea rows="4" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brandCoral focus:border-transparent" placeholder="How can we help you?"></textarea>
                            </div>

                            <button type="submit" className="w-full bg-brandCoral text-white py-4 rounded-lg font-medium hover:bg-opacity-90 transition-colors">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
