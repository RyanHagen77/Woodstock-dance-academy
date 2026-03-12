import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-light mb-4 font-cinzel">
              Woodstock Dance Academy
            </h3>
            <p className="text-sm text-gray-400 font-jost">
              Excellence in classical ballet training
            </p>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-4 font-cinzel">Quick Links</h4>
            <ul className="space-y-2 text-sm font-jost">
              <li>
                <Link to="/ballet-program" className="text-gray-400 hover:text-gold transition-colors">
                  Ballet Program
                </Link>
              </li>
              <li>
                <Link to="/class-info" className="text-gray-400 hover:text-gold transition-colors">
                  Class Info
                </Link>
              </li>
              <li>
                <Link to="/instructors" className="text-gray-400 hover:text-gold transition-colors">
                  Our Instructors
                </Link>
              </li>
              <li>
                <Link to="/location" className="text-gray-400 hover:text-gold transition-colors">
                  Location
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-gold transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-4 font-cinzel">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400 font-jost">
              <li>227 E Calhoun St</li>
              <li>Woodstock, IL 60098</li>
              <li>(815) 555-1234</li>
              <li>info@woodstockdance.com</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-4 font-cinzel">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold transition-colors" aria-label="Instagram">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold transition-colors" aria-label="Facebook">
                <Facebook size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400 font-jost">
            © {new Date().getFullYear()} Woodstock Dance Academy. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/admin" className="text-sm text-gray-600 hover:text-gold transition-colors font-jost">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
