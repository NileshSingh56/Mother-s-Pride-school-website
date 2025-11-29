import React from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-heading font-bold mb-4">Mother's Pride Hr Sec School</h3>
            <p className="text-gray-300">
              Empowering students with quality education and fostering excellence in learning.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-brand-cream">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-brand-cream transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-gray-300 hover:text-brand-cream transition">
                  Courses
                </Link>
              </li>
              <li>
                <Link to="/faculty" className="text-gray-300 hover:text-brand-cream transition">
                  Faculty
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-gray-300 hover:text-brand-cream transition">
                  News
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-brand-cream">Resources</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/gallery" className="text-gray-300 hover:text-brand-cream transition">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-brand-cream transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-brand-cream">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <FiMapPin />
                <span className="text-gray-300">MP Nagar, Near Circuit House, Satna, 485001</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiPhone />
                <span className="text-gray-300">9827573820</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiMail />
                <span className="text-gray-300">gupta9827573820@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; {new Date().getFullYear()} Mother's Pride Hr Sec School. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

