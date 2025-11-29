import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FiArrowRight, FiSend } from 'react-icons/fi';
import { highlights } from '../data/highlights';

const Home = () => {
  const [featuredNews, setFeaturedNews] = useState([]);
  const [courses, setCourses] = useState([]);
  const [talkForm, setTalkForm] = useState({
    parentName: '',
    email: '',
    phone: '',
    studentGrade: '',
    message: '',
  });
  const [talkStatus, setTalkStatus] = useState({ type: '', message: '' });
  const videoRef = useRef(null);

  useEffect(() => {
    fetchFeaturedNews();
    fetchCourses();
    
    // Set video playback rate for slow motion (0.5 = half speed)
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5;
    }
  }, []);

  const fetchFeaturedNews = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/news?featured=true');
      setFeaturedNews(res.data.slice(0, 3));
    } catch (error) {
      console.error('Error fetching news:', error);
    }
  };

  const fetchCourses = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/courses');
      setCourses(res.data.slice(0, 3));
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  const handleTalkChange = (e) => {
    const { name, value } = e.target;
    setTalkForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleTalkSubmit = async (e) => {
    e.preventDefault();
    setTalkStatus({ type: 'loading', message: 'Sending your request...' });
    try {
      await axios.post('http://localhost:5000/api/contact', {
        name: talkForm.parentName,
        email: talkForm.email,
        phone: talkForm.phone,
        subject: talkForm.studentGrade
          ? `Talk to School (${talkForm.studentGrade})`
          : 'Talk to School Inquiry',
        message: talkForm.message,
        type: 'talk-to-school',
        sourcePage: 'home',
      });
      setTalkStatus({ type: 'success', message: 'Thank you! Our team will contact you shortly.' });
      setTalkForm({
        parentName: '',
        email: '',
        phone: '',
        studentGrade: '',
        message: '',
      });
    } catch (error) {
      setTalkStatus({
        type: 'error',
        message: error.response?.data?.message || 'Unable to send request. Please try again.',
      });
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="text-white py-24 relative overflow-hidden min-h-[600px] flex items-center bg-brand-navy">
        {/* Background Video */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source src="/images/hero-video.mp4" type="video/mp4" />
          <source src="/images/hero-video.webm" type="video/webm" />
          {/* Fallback to image if video not available */}
          <img
            src="/images/hero-bg.jpg"
            alt="Hero Background"
            className="absolute top-0 left-0 w-full h-full object-cover"
          />
        </video>
        
        {/* Dark Overlay for text readability */}
        <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-45 z-10"></div>
        
        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 drop-shadow-lg">
              Welcome to Mother's Pride Hr Sec School
            </h1>
            <p className="text-xl mb-10 text-gray-100 max-w-3xl mx-auto">
              Empowering students with quality education and fostering excellence in learning
            </p>
            <div className="space-x-4">
              <Link
                to="/courses"
                className="cta-gradient px-8 py-3 rounded-lg font-semibold inline-block shadow-lg"
              >
                Explore Courses
              </Link>
              <Link
                to="/about"
                className="bg-transparent border-2 border-white/80 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition inline-block shadow-lg"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  to={`/highlights/${item.slug}`}
                  key={item.slug}
                  className="block text-center p-6 bg-white rounded-2xl shadow-card border border-gray-50 hover:-translate-y-1 hover:shadow-xl transition focus-visible:ring-4 focus-visible:ring-primary-200"
                >
                  <div className="bg-primary-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary-100">
                    <Icon className="text-primary-600 text-2xl" />
              </div>
                  <h3 className="text-xl font-heading font-semibold mb-2 text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.excerpt}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-eyebrow">Academics</span>
            <h2 className="text-4xl font-heading font-bold mb-4 text-brand-navy">Featured Courses</h2>
            <p className="text-gray-600 text-lg">Explore our wide range of courses</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.map((course, idx) => {
              const courseImages = [
                '/images/course-1.jpg',
                '/images/course-2.jpg',
                '/images/course-3.jpg',
              ];
              const fallbackImages = [
                'https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1200&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1200&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1200&auto=format&fit=crop',
              ];
              const imgSrc = course.image || courseImages[idx % courseImages.length];
              const fallbackSrc = fallbackImages[idx % fallbackImages.length];
              return (
                <div
                  key={course._id}
                  className="bg-white rounded-2xl shadow-card overflow-hidden hover:-translate-y-1 hover:shadow-xl transition"
                >
                  <img
                    src={imgSrc}
                    alt={course.title}
                    className="h-48 w-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = fallbackSrc;
                    }}
                  />
                <div className="p-6">
                    <h3 className="text-xl font-heading font-semibold mb-2 text-brand-navy">
                      {course.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {course.description.substring(0, 100)}...
                    </p>
                  <Link
                    to="/courses"
                    className="text-primary-600 font-semibold hover:text-primary-700 flex items-center"
                  >
                    Learn More <FiArrowRight className="ml-2" />
                  </Link>
                </div>
              </div>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/courses"
              className="cta-gradient px-8 py-3 rounded-lg font-semibold inline-block shadow-lg"
            >
              View All Courses
            </Link>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-eyebrow">Updates</span>
            <h2 className="text-4xl font-heading font-bold mb-4 text-brand-navy">Latest News & Announcements</h2>
            <p className="text-gray-600 text-lg">
              Stay updated with Mother's Pride Hr Sec School news
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredNews.map((news, idx) => {
              const newsImages = [
                '/images/news-1.jpg',
                '/images/news-2.jpg',
                '/images/news-3.jpg',
              ];
              const fallbackImages = [
                'https://images.unsplash.com/photo-1523580846011-44d362c3b2b4?q=80&w=1200&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1537202108838-e7072bad1927?q=80&w=1200&auto=format&fit=crop',
              ];
              const imgSrc = news.image || newsImages[idx % newsImages.length];
              const fallbackSrc = fallbackImages[idx % fallbackImages.length];
              return (
                <div
                  key={news._id}
                  className="bg-white rounded-2xl shadow-card overflow-hidden hover:-translate-y-1 hover:shadow-xl transition"
                >
                  <img
                    src={imgSrc}
                    alt={news.title}
                    className="h-48 w-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = fallbackSrc;
                    }}
                  />
                <div className="p-6">
                    <span className="text-primary-600 text-sm font-semibold uppercase tracking-wide">
                      {news.category}
                    </span>
                    <h3 className="text-xl font-heading font-semibold mb-2 mt-2 text-brand-navy">
                      {news.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {news.content.substring(0, 100)}...
                    </p>
                  <Link
                    to="/news"
                    className="text-primary-600 font-semibold hover:text-primary-700 flex items-center"
                  >
                    Read More <FiArrowRight className="ml-2" />
                  </Link>
                </div>
              </div>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/news"
              className="cta-gradient px-8 py-3 rounded-lg font-semibold inline-block shadow-lg"
            >
              View All News
            </Link>
          </div>
        </div>
      </section>

      {/* Talk to School */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-card border border-gray-100 grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-gray-100">
              <span className="section-eyebrow">Talk to School</span>
              <h2 className="text-4xl font-heading font-bold text-brand-navy mt-3">
                Need Guidance? Let's Connect.
              </h2>
              <p className="text-gray-600 text-lg mt-5">
                Whether you have questions about admissions, curriculum, or campus life, share your
                details and we'll schedule a personalised call or school visit for you.
              </p>
              <ul className="mt-6 space-y-3 text-gray-600">
                <li>• Quick response from the admissions counsellor</li>
                <li>• Personalised walkthrough of programs</li>
                <li>• Assistance with the enrollment process</li>
              </ul>
            </div>
            <div className="p-8 md:p-12">
              <form className="space-y-5" onSubmit={handleTalkSubmit}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Parent/Guardian Name *
                  </label>
                  <input
                    type="text"
                    name="parentName"
                    required
                    value={talkForm.parentName}
                    onChange={handleTalkChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={talkForm.email}
                      onChange={handleTalkChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={talkForm.phone}
                      onChange={handleTalkChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Student Grade Seeking Admission
                  </label>
                  <select
                    name="studentGrade"
                    value={talkForm.studentGrade}
                    onChange={handleTalkChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">Select grade</option>
                    <option value="Nursery to 5th">Nursery to 5th</option>
                    <option value="Class 6 to 8">Class 6 to 8</option>
                    <option value="Class 9 to 10">Class 9 to 10</option>
                    <option value="Class 11 to 12">Class 11 to 12</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    How can we help?
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    value={talkForm.message}
                    onChange={handleTalkChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Tell us about your child or the information you need..."
                  ></textarea>
                </div>
                {talkStatus.message && (
                  <div
                    className={`p-4 rounded-lg ${
                      talkStatus.type === 'success'
                        ? 'bg-green-100 text-green-700'
                        : talkStatus.type === 'error'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {talkStatus.message}
                  </div>
                )}
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center cta-gradient px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition"
                >
                  <FiSend className="mr-2" />
                  Request a Call Back
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Gallery */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-eyebrow">Life @ Campus</span>
            <h2 className="text-4xl font-heading font-bold mb-4 text-brand-navy">Campus Glimpses</h2>
            <p className="text-gray-600 text-lg">A peek into our vibrant campus life</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              '/images/campus-1.jpg',
              '/images/campus-2.jpg',
              '/images/campus-3.jpg',
              '/images/campus-4.jpg',
              '/images/campus-5.jpg',
              '/images/campus-6.jpg',
            ].map((src, i) => {
              const fallbackImages = [
                'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1523580846011-44d362c3b2b4?q=80&w=1200&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1200&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1200&auto=format&fit=crop',
              ];
              return (
              <div key={i} className="overflow-hidden rounded-lg aspect-square">
                <img
                  src={src}
                  alt="Campus"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = fallbackImages[i % fallbackImages.length];
                  }}
                />
              </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

