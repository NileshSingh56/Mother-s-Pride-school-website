import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FiClock, FiUser, FiDollarSign, FiBookOpen, FiTrendingUp, FiSend } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { gradeCourses } from '../data/gradeCourses';

const initialEnrollState = {
  studentName: '',
  email: '',
  phone: '',
  courseId: '',
  preferredStart: '',
  message: '',
};

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrollForm, setEnrollForm] = useState(initialEnrollState);
  const [enrollStatus, setEnrollStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/courses');
      setCourses(res.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEnrollChange = (e) => {
    const { name, value } = e.target;
    setEnrollForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEnrollSubmit = async (e) => {
    e.preventDefault();
    const selectedCourse = courses.find((course) => course._id === enrollForm.courseId);

    if (!selectedCourse) {
      setEnrollStatus({ type: 'error', message: 'Please select a course before submitting.' });
      return;
    }

    setEnrollStatus({ type: 'loading', message: 'Submitting your request...' });

    try {
      await axios.post('http://localhost:5000/api/enrollments', {
        ...enrollForm,
        courseTitle: selectedCourse.title,
        sourcePage: 'courses',
      });
      setEnrollStatus({ type: 'success', message: 'Enrollment request submitted successfully!' });
      setEnrollForm(initialEnrollState);
    } catch (error) {
      setEnrollStatus({
        type: 'error',
        message: error.response?.data?.message || 'Failed to submit enrollment request',
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-cream">
        <div className="text-xl text-brand-navy">Loading courses...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 bg-brand-cream text-brand-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-eyebrow">Academics</span>
          <h1 className="text-4xl font-heading font-bold mt-2 mb-4">Our Courses</h1>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Explore our comprehensive range of courses designed to spark curiosity and prepare every learner for the future.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course._id}
              className="bg-white rounded-2xl shadow-card border border-gray-50 overflow-hidden hover:-translate-y-1 hover:shadow-xl transition"
            >
              <div className="h-48 bg-gradient-to-br from-primary-50 via-white to-primary-100 relative">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,#5f8dff,transparent_55%)]" />
              </div>
              <div className="p-6">
                <span className="text-primary-600 text-sm font-semibold uppercase tracking-wide">
                  {course.category || 'General'}
                </span>
                <h3 className="text-xl font-heading font-semibold mb-2 mt-2">{course.title}</h3>
                <p className="text-gray-600 mb-4">{course.description}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <FiClock className="mr-2" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <FiUser className="mr-2" />
                    <span>{course.instructor}</span>
                  </div>
                  {course.price > 0 && (
                    <div className="flex items-center text-gray-600">
                      <FiDollarSign className="mr-2" />
                      <span>${course.price}</span>
                    </div>
                  )}
                </div>
                <button className="w-full cta-gradient py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition">
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {courses.length === 0 && (
          <div className="text-center py-12 text-gray-600 text-lg">
            No courses available at the moment.
          </div>
        )}

        <section className="mt-20">
          <div className="text-center mb-10">
            <span className="section-eyebrow">Curriculum Pathways</span>
            <h2 className="text-3xl font-heading font-bold text-brand-navy mt-2">
              Class 9th to 12th Course Plans
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto mt-3">
              Every stream is mapped with NCERT guidelines and enriched with experiential projects,
              ensuring students are board-ready and future-ready.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {gradeCourses.map((grade) => {
              const discountPercent =
                grade.originalPrice && grade.originalPrice > grade.price
                  ? Math.round(((grade.originalPrice - grade.price) / grade.originalPrice) * 100)
                  : null;
              return (
              <div
                key={grade.grade}
                className="bg-white rounded-3xl shadow-card border border-gray-50 p-8 hover:-translate-y-1 hover:shadow-xl transition"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="section-eyebrow">{grade.board}</span>
                    <h3 className="text-2xl font-heading font-bold text-brand-navy mt-2">
                      {grade.grade}
                    </h3>
                  </div>
                  <Link
                    to={`/courses/grade/${grade.slug}`}
                    className="w-12 h-12 rounded-2xl bg-primary-50 border border-primary-100 flex items-center justify-center text-primary-600 hover:bg-primary-100 focus-visible:ring-4 focus-visible:ring-primary-200 transition"
                    aria-label={`View details for ${grade.grade}`}
                  >
                    {grade.grade === 'Class 11' || grade.grade === 'Class 12' ? (
                      <FiTrendingUp size={22} />
                    ) : (
                      <FiBookOpen size={22} />
                    )}
                  </Link>
                </div>
                <p className="text-gray-600 mb-2">{grade.focus}</p>
                {grade.price && (
                  <p className="text-primary-700 font-semibold mb-3">
                    Fee:{' '}
                    {grade.originalPrice && grade.originalPrice > grade.price && (
                      <span className="text-gray-400 line-through mr-2">
                        ₹{grade.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                    <span>₹{grade.price.toLocaleString('en-IN')}</span>
                    {discountPercent ? (
                      <span className="text-green-600 text-sm font-semibold ml-2">
                        {discountPercent}% off
                      </span>
                    ) : null}
                  </p>
                )}
                <div className="flex flex-wrap gap-2 mb-5">
                  {grade.subjects.map((subject) => (
                    <span
                      key={subject}
                      className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm border border-primary-100"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
                <ul className="space-y-2 text-gray-600">
                  {grade.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="text-primary-600 mt-1">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              );
            })}
          </div>
        </section>

        <section className="mt-16">
          <div className="bg-white rounded-3xl shadow-card border border-gray-50 p-8">
            <div className="text-center mb-8">
              <span className="section-eyebrow">Talk to Admissions</span>
              <h2 className="text-3xl font-heading font-bold text-brand-navy mt-2">
                Enroll in Your Preferred Course
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-3">
                Fill out the quick form below and our admissions team will get back to you with
                the next steps.
              </p>
            </div>
            <form onSubmit={handleEnrollSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Student Name *
                </label>
                <input
                  type="text"
                  name="studentName"
                  required
                  value={enrollForm.studentName}
                  onChange={handleEnrollChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={enrollForm.email}
                  onChange={handleEnrollChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={enrollForm.phone}
                  onChange={handleEnrollChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Course *</label>
                <select
                  name="courseId"
                  required
                  disabled={!courses.length}
                  value={enrollForm.courseId}
                  onChange={handleEnrollChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">{courses.length ? 'Select a course' : 'No courses available'}</option>
                  {courses.map((course) => (
                    <option key={course._id} value={course._id}>
                      {course.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Start Date
                </label>
                <input
                  type="date"
                  name="preferredStart"
                  value={enrollForm.preferredStart}
                  onChange={handleEnrollChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message / Special Requirements
                </label>
                <textarea
                  name="message"
                  rows="4"
                  value={enrollForm.message}
                  onChange={handleEnrollChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Tell us more about your goals..."
                ></textarea>
              </div>
              {enrollStatus.message && (
                <div
                  className={`md:col-span-2 p-4 rounded-lg ${
                    enrollStatus.type === 'success'
                      ? 'bg-green-100 text-green-700'
                      : enrollStatus.type === 'error'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-blue-100 text-blue-700'
                  }`}
                >
                  {enrollStatus.message}
                </div>
              )}
              <div className="md:col-span-2 flex justify-center">
                <button
                  type="submit"
                  className="inline-flex items-center cta-gradient px-8 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition"
                >
                  <FiSend className="mr-2" />
                  Submit Enrollment Request
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Courses;

