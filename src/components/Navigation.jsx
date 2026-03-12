import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const navLinks = [
    { path: '/ballet-program', label: 'Ballet Program' },
    { path: '/instructors', label: 'Our Instructors' },
    { path: '/class-info', label: 'Class Info and Pricing' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || !isHomePage ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5">
        <div className="flex justify-between items-center">
          <Link 
            to="/" 
            className="flex flex-col cursor-pointer font-cinzel"
          >
            <span
              className={`text-2xl lg:text-3xl font-light tracking-widest transition-colors ${
                isScrolled || !isHomePage ? 'text-black' : 'text-white drop-shadow-2xl'
              }`}
            >
              Woodstock Dance Academy
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm tracking-wide transition-all duration-300 font-jost ${
                  isScrolled || !isHomePage
                    ? 'text-gray-800 hover:text-gold'
                    : 'text-white hover:text-gold drop-shadow-lg'
                } ${location.pathname === link.path ? 'font-medium border-b-2 border-current pb-1' : 'font-light'}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden transition-colors ${isScrolled || !isHomePage ? 'text-black' : 'text-white'}`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-6 pb-4 bg-white rounded-lg shadow-xl">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block w-full text-left px-6 py-4 text-gray-800 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0 font-jost"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;