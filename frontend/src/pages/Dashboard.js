import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiShield } from 'react-icons/fi';

const Dashboard = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user.name}!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Role</p>
                <p className="text-2xl font-bold mt-1 capitalize">{user.role}</p>
              </div>
              <div className="bg-primary-100 p-3 rounded-lg">
                <FiShield className="text-primary-600 text-2xl" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Email</p>
                <p className="text-lg font-semibold mt-1">{user.email}</p>
              </div>
              <div className="bg-primary-100 p-3 rounded-lg">
                <FiMail className="text-primary-600 text-2xl" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Name</p>
                <p className="text-lg font-semibold mt-1">{user.name}</p>
              </div>
              <div className="bg-primary-100 p-3 rounded-lg">
                <FiUser className="text-primary-600 text-2xl" />
              </div>
            </div>
          </div>
        </div>

        {isAdmin && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4 text-yellow-800">Admin Panel</h2>
            <p className="text-yellow-700">
              As an admin, you can manage courses, faculty, news, gallery, and contact messages
              through the API endpoints. Use tools like Postman or create an admin interface
              to interact with the backend.
            </p>
          </div>
        )}

        {!isAdmin && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">Student Information</h2>
            {user.studentId && (
              <p className="text-gray-600">
                <span className="font-semibold">Student ID:</span> {user.studentId}
              </p>
            )}
            <p className="text-gray-600 mt-2">
              You can browse courses, view faculty, read news, and explore the gallery.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

