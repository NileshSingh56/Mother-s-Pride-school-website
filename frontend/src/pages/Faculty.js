import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FiMail, FiPhone, FiBook } from 'react-icons/fi';

const Faculty = () => {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFaculty();
  }, []);

  const fetchFaculty = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/faculty');
      setFaculty(res.data);
    } catch (error) {
      console.error('Error fetching faculty:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Our Faculty</h1>
          <p className="text-gray-600 text-lg">
            Meet our experienced and dedicated faculty members
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {faculty.map((member) => (
            <div
              key={member._id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
            >
              <div className="h-64 bg-gradient-to-r from-primary-400 to-primary-600"></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-primary-600 font-semibold mb-2">{member.designation}</p>
                <p className="text-gray-600 mb-4">{member.department}</p>
                {member.bio && (
                  <p className="text-gray-600 text-sm mb-4">{member.bio.substring(0, 100)}...</p>
                )}
                {member.qualifications && member.qualifications.length > 0 && (
                  <div className="mb-4">
                    <div className="flex items-center text-gray-600 mb-2">
                      <FiBook className="mr-2" />
                      <span className="font-semibold">Qualifications:</span>
                    </div>
                    <ul className="list-disc list-inside text-sm text-gray-600 ml-6">
                      {member.qualifications.map((qual, index) => (
                        <li key={index}>{qual}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="space-y-2">
                  <div className="flex items-center text-gray-600 text-sm">
                    <FiMail className="mr-2" />
                    <span>{member.email}</span>
                  </div>
                  {member.phone && (
                    <div className="flex items-center text-gray-600 text-sm">
                      <FiPhone className="mr-2" />
                      <span>{member.phone}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {faculty.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No faculty information available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Faculty;

