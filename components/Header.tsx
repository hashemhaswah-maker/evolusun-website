import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Phone } from 'lucide-react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Testimonials', path: '/testimonials' },
    { label: 'FAQ', path: '/faq' },
  ];

  const headerClasses = `fixed w-full z-50 transition-all duration-300 ${
    isScrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 backdrop-blur-sm py-4'
  }`;

  return (
    <header className={headerClasses}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group" onClick={closeMenu}>
            <div className="bg-solar-yellow p-2 rounded-full group-hover:rotate-12 transition-transform">
              <Sun className="w-6 h-6 text-solar-blue" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-solar-blue leading-none tracking-tight">EvoluSun</span>
              <span className="text-xs font-medium text-solar-orange tracking-widest uppercase">Energy</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-solar-orange ${
                  location.pathname === link.path ? 'text-solar-orange font-bold' : 'text-solar-dark'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA & Phone */}
          <div className="hidden md:flex items-center gap-6">
            <a href="tel:+18133601644" className="flex items-center gap-2 text-solar-blue font-semibold hover:text-solar-orange transition-colors">
              <Phone className="w-4 h-4" />
              <span>(813) 360-1644</span>
            </a>
            <Link
              to="/contact"
              className="bg-solar-yellow text-solar-blue hover:bg-yellow-400 px-5 py-2.5 rounded-full text-sm font-bold transition-colors shadow-sm"
            >
              Get a Free Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-solar-dark p-2 hover:bg-gray-100 rounded-md transition-colors"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-white shadow-lg transition-all duration-300 ease-in-out transform origin-top ${
          isOpen ? 'scale-y-100 opacity-100 visible' : 'scale-y-0 opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col py-4 px-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={closeMenu}
              className={`text-base font-medium py-2 border-b border-gray-100 ${
                location.pathname === link.path ? 'text-solar-orange' : 'text-solar-dark'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a href="tel:+18133601644" className="flex items-center gap-2 text-solar-blue font-semibold py-2">
            <Phone className="w-4 h-4" />
            <span>(813) 360-1644</span>
          </a>
          <Link
            to="/contact"
            onClick={closeMenu}
            className="bg-solar-yellow text-solar-blue text-center py-3 rounded-lg font-bold hover:bg-yellow-400 transition-colors"
          >
            Get a Free Quote
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;