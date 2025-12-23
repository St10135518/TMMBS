import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Mail, MessageCircle, Star } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-[#0f1419] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#d4af37] to-[#f4d03f] rounded-lg flex items-center justify-center">
                <span className="text-[#1e3a5f] font-bold text-xl">T</span>
              </div>
              <div>
                <h3 className="text-xl font-bold font-['Playfair_Display']">TMMBS</h3>
                <p className="text-xs text-gray-400">Business Management Consulting</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              World-class business management consulting services in Sandton, South Africa. We deliver excellence in strategy and advisory.
            </p>
            <div className="flex items-center space-x-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#d4af37] text-[#d4af37]" />
                ))}
              </div>
              <span className="text-sm text-gray-300">5.0 (4 reviews)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-300 hover:text-[#d4af37] transition-colors duration-200 text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-[#d4af37] transition-colors duration-200 text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-[#d4af37] transition-colors duration-200 text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-[#d4af37] transition-colors duration-200 text-sm">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm leading-relaxed">
                  140 West St, Sandhurst<br />
                  Sandton, 2196<br />
                  Webber Wentzel Building
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#d4af37] flex-shrink-0" />
                <a href="tel:0100352779" className="text-gray-300 hover:text-[#d4af37] transition-colors text-sm">
                  010 035 2779
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#d4af37] flex-shrink-0" />
                <a href="mailto:info@tmmbs.co.za" className="text-gray-300 hover:text-[#d4af37] transition-colors text-sm">
                  info@tmmbs.co.za
                </a>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Business Hours</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="text-gray-300 font-medium">Monday - Friday</p>
                  <p className="text-gray-400">09:00 - 17:00</p>
                  <p className="text-gray-400 mt-2">Saturday - Sunday</p>
                  <p className="text-gray-400">Closed</p>
                </div>
              </div>
            </div>
            <a
              href="https://wa.me/27100352779"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 mt-6 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-md text-white text-sm font-medium transition-colors duration-200"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} TMMBS. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm text-center md:text-right">
              Professional Business Management Consulting Services in South Africa
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};