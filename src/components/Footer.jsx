import React from 'react';
import { FiInstagram, FiFacebook, FiLinkedin, FiTwitter, FiMapPin, FiMail, FiPhone } from 'react-icons/fi';

const Footer = () => {
    return (
        <footer className="bg-mutedSand pt-16 pb-8 text-charcoal">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand & About */}
                    <div>
                        <h3 className="text-2xl font-heading font-bold text-brandCoral mb-4">
                            StayZah<span className="text-charcoal">.</span>
                        </h3>
                        <p className="text-sm leading-relaxed mb-6 opacity-80">
                            Premium living spaces designed exclusively for ambitious women.
                            Safety, style, and community in every corner.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-charcoal hover:text-brandCoral transition-colors text-xl"><FiInstagram /></a>
                            <a href="#" className="text-charcoal hover:text-brandCoral transition-colors text-xl"><FiFacebook /></a>
                            <a href="#" className="text-charcoal hover:text-brandCoral transition-colors text-xl"><FiLinkedin /></a>
                            <a href="#" className="text-charcoal hover:text-brandCoral transition-colors text-xl"><FiTwitter /></a>
                        </div>
                    </div>

                    {/* Explore */}
                    <div>
                        <h4 className="font-heading font-bold text-lg mb-6">Explore</h4>
                        <ul className="space-y-3 text-sm opacity-80">
                            <li><a href="#" className="hover:text-brandCoral transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-brandCoral transition-colors">Our Rooms</a></li>
                            <li><a href="#" className="hover:text-brandCoral transition-colors">Locations</a></li>
                            <li><a href="#" className="hover:text-brandCoral transition-colors">Community Events</a></li>
                            <li><a href="#" className="hover:text-brandCoral transition-colors">Services</a></li>
                        </ul>
                    </div>

                    {/* For Partners */}
                    <div>
                        <h4 className="font-heading font-bold text-lg mb-6">For Partners</h4>
                        <ul className="space-y-3 text-sm opacity-80">
                            <li><a href="#" className="hover:text-brandCoral transition-colors">Partner with Us</a></li>
                            <li><a href="#" className="hover:text-brandCoral transition-colors">Property Owners</a></li>
                            <li><a href="#" className="hover:text-brandCoral transition-colors">Real Estate Investors</a></li>
                            <li><a href="#" className="hover:text-brandCoral transition-colors">Corporate Tie-ups</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-heading font-bold text-lg mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-sm opacity-80">
                            <li className="flex items-start space-x-3">
                                <FiMapPin className="mt-1 flex-shrink-0 text-brandCoral" />
                                <span>123, Green Park Main,<br />New Delhi, India 110016</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <FiPhone className="flex-shrink-0 text-brandCoral" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <FiMail className="flex-shrink-0 text-brandCoral" />
                                <span>hello@stayzah.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-charcoal/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs opacity-60">
                    <p>&copy; {new Date().getFullYear()} StayZah. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-brandCoral">Privacy Policy</a>
                        <a href="#" className="hover:text-brandCoral">Terms of Service</a>
                        <a href="#" className="hover:text-brandCoral">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
