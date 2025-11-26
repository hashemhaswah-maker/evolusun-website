import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, Facebook, Twitter, Instagram, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-solar-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sun className="w-8 h-8 text-solar-yellow" />
              <span className="text-2xl font-bold">EvoluSun</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Empowering Saint Petersburg homes and businesses with clean, efficient, and reliable solar energy solutions. Join the green revolution today.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-gray-400 hover:text-solar-yellow transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-solar-yellow transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-solar-yellow transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-solar-yellow">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors">Our Services</Link></li>
              <li><Link to="/testimonials" className="text-gray-400 hover:text-white transition-colors">Testimonials</Link></li>
              <li><Link to="/faq" className="text-gray-400 hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-solar-yellow">Services</h3>
            <ul className="space-y-3">
              <li className="text-gray-400">Residential Solar</li>
              <li className="text-gray-400">Commercial Solar</li>
              <li className="text-gray-400">Smart Home Security</li>
              <li className="text-gray-400">Battery Backup</li>
              <li className="text-gray-400">System Monitoring</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-solar-yellow">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-solar-orange shrink-0 mt-1" />
                <span className="text-gray-400">Saint Petersburg, FL<br />Serving the Tampa Bay Area</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-solar-orange shrink-0" />
                <a href="tel:+18133601644" className="text-gray-400 hover:text-white transition-colors">(813) 360-1644</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-solar-orange shrink-0" />
                <a href="mailto:info@evolusunenergy.com" className="text-gray-400 hover:text-white transition-colors">info@evolusunenergy.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {currentYear} EvoluSun Energy. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;