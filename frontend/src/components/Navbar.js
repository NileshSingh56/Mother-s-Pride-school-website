import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-heading font-bold text-brand-navy">
              Mother's Pride Hr Sec School
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-[#444444] hover:text-primary-600 transition">
              Home
            </Link>
            <Link to="/about" className="text-[#444444] hover:text-primary-600 transition">
              About
            </Link>
            <Link to="/courses" className="text-[#444444] hover:text-primary-600 transition">
              Courses
            </Link>
            <Link to="/faculty" className="text-[#444444] hover:text-primary-600 transition">
              Faculty
            </Link>
            <Link to="/news" className="text-[#444444] hover:text-primary-600 transition">
              News
            </Link>
            {isAuthenticated && isAdmin && (
              <Link to="/admin" className="text-[#444444] hover:text-primary-600 transition">
                Admin Panel
              </Link>
            )}
            <Link to="/gallery" className="text-[#444444] hover:text-primary-600 transition">
              Gallery
            </Link>
            <Link to="/contact" className="text-[#444444] hover:text-primary-600 transition">
              Contact
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="text-[#444444] hover:text-primary-600 transition">
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="cta-gradient px-4 py-2 rounded-lg font-semibold shadow-md hover:shadow-lg transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="cta-gradient px-4 py-2 rounded-lg font-semibold shadow-md hover:shadow-lg transition"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#444444] hover:text-primary-600"
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-100 shadow-inner">
            <Link
              to="/"
              className="block px-3 py-2 text-[#444444] hover:bg-primary-50 rounded"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="block px-3 py-2 text-[#444444] hover:bg-primary-50 rounded"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              to="/courses"
              className="block px-3 py-2 text-[#444444] hover:bg-primary-50 rounded"
              onClick={() => setIsOpen(false)}
            >
              Courses
            </Link>
            <Link
              to="/faculty"
              className="block px-3 py-2 text-[#444444] hover:bg-primary-50 rounded"
              onClick={() => setIsOpen(false)}
            >
              Faculty
            </Link>
            <Link
              to="/news"
              className="block px-3 py-2 text-[#444444] hover:bg-primary-50 rounded"
              onClick={() => setIsOpen(false)}
            >
              News
            </Link>
            <Link
              to="/gallery"
              className="block px-3 py-2 text-[#444444] hover:bg-primary-50 rounded"
              onClick={() => setIsOpen(false)}
            >
              Gallery
            </Link>
            <Link
              to="/contact"
              className="block px-3 py-2 text-[#444444] hover:bg-primary-50 rounded"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="block px-3 py-2 text-[#444444] hover:bg-primary-50 rounded"
                  onClick={() => setIsOpen(false)}
                >
                  Dashboard
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="block px-3 py-2 text-[#444444] hover:bg-primary-50 rounded"
                    onClick={() => setIsOpen(false)}
                  >
                    Admin Panel
                  </Link>
                )}
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 text-[#444444] hover:bg-primary-50 rounded"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="block px-3 py-2 text-[#444444] hover:bg-primary-50 rounded"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

