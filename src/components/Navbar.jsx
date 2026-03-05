import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-scroll';

const navItems = [
    "About Me",
    "Experience",
    "Projects",
    "Skills",
    "Education",
    "Contact"
];

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <div className="text-xl font-poppins font-bold text-primary">
                        <Link to="hero" smooth={true} duration={500} offset={-80} className="cursor-pointer">
                            THEJAA SHREE
                        </Link>
                    </div>

                    <div className="hidden md:flex space-x-8">
                        {navItems.map((item) => (
                            <Link
                                key={item}
                                to={item.toLowerCase().replace(' ', '-')}
                                smooth={true}
                                duration={500}
                                offset={-80}
                                className="text-secondary hover:text-accent font-medium text-sm tracking-wide cursor-pointer transition-colors"
                                activeClass="text-accent"
                                spy={true}
                            >
                                {item}
                            </Link>
                        ))}
                    </div>

                    <div className="md:hidden flex items-center">
                        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-primary hover:text-accent transition-colors">
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-white shadow-lg absolute w-full left-0 top-full border-t border-gray-100">
                    <div className="px-4 pt-2 pb-4 space-y-1">
                        {navItems.map((item) => (
                            <Link
                                key={item}
                                to={item.toLowerCase().replace(' ', '-')}
                                smooth={true}
                                duration={500}
                                offset={-80}
                                className="block px-4 py-3 text-base font-medium text-secondary hover:text-accent hover:bg-soft-lavender/50 cursor-pointer rounded-xl transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
