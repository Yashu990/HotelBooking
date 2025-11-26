import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Rooms', href: '/rooms' },
        { name: 'Locations', href: '/locations' },
        { name: 'Community', href: '/community' },
        { name: 'Services', href: '/services' },
        { name: 'Partner', href: '/partner' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-4 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="text-2xl font-heading font-bold text-brandCoral">
                    StayZah<span className="text-charcoal">.</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
                    {navLinks.map((link) => (
                        <Link key={link.name} to={link.href} className="text-charcoal hover:text-brandCoral font-medium transition-colors text-sm xl:text-base">
                            {link.name}
                        </Link>
                    ))}
                    <button className="bg-brandCoral text-white px-6 py-2 rounded-full font-medium hover:bg-opacity-90 transition-transform hover:scale-105 shadow-md whitespace-nowrap">
                        Book Tour
                    </button>
                </nav>

                {/* Mobile Menu Button */}
                <button className="lg:hidden text-charcoal text-2xl" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <FiX /> : <FiMenu />}
                </button>

                {/* Mobile Nav */}
                {isOpen && (
                    <div className="absolute top-full left-0 w-full bg-white shadow-lg py-6 px-4 flex flex-col space-y-4 lg:hidden border-t border-gray-100">
                        {navLinks.map((link) => (
                            <Link key={link.name} to={link.href} className="text-charcoal hover:text-brandCoral font-medium text-lg" onClick={() => setIsOpen(false)}>
                                {link.name}
                            </Link>
                        ))}
                        <button className="bg-brandCoral text-white px-6 py-3 rounded-full font-medium w-full">
                            Book Virtual Tour
                        </button>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
