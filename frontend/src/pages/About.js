import React from 'react';
import { FiTarget, FiEye, FiHeart } from 'react-icons/fi';

const About = () => {
  return (
    <div className="min-h-screen bg-brand-cream text-brand-navy">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-brand-navy text-white py-20">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top,#5f8dff,transparent_50%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="section-eyebrow text-white/80">Who We Are</span>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            About Mother's Pride Hr Sec School
          </h1>
          <p className="text-xl text-white/80 max-w-3xl">
            Dedicated to providing quality education and nurturing future leaders
          </p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-eyebrow">Guiding Pillars</span>
            <h2 className="text-4xl font-heading font-bold mt-2">
              Mission, Vision & Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-2xl shadow-card border border-gray-50">
              <div className="bg-primary-50 border border-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiTarget className="text-primary-600 text-2xl" />
              </div>
              <h3 className="text-2xl font-heading font-semibold mb-4 text-brand-navy">
                Our Mission
              </h3>
              <p className="text-gray-600">
                To provide exceptional education that empowers students to achieve their full potential
                and become responsible global citizens.
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-card border border-gray-50">
              <div className="bg-primary-50 border border-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiEye className="text-primary-600 text-2xl" />
              </div>
              <h3 className="text-2xl font-heading font-semibold mb-4 text-brand-navy">
                Our Vision
              </h3>
              <p className="text-gray-600">
                To be a leading educational institution recognized for academic excellence,
                innovation, and character development.
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-card border border-gray-50">
              <div className="bg-primary-50 border border-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiHeart className="text-primary-600 text-2xl" />
              </div>
              <h3 className="text-2xl font-heading font-semibold mb-4 text-brand-navy">
                Our Values
              </h3>
              <p className="text-gray-600">
                Integrity, Excellence, Respect, Innovation, and Community - these values guide
                everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <span className="section-eyebrow">Legacy</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2">
                Our History
              </h2>
            </div>
            <div className="prose prose-lg mx-auto text-gray-700">
              <p className="text-gray-700 mb-4">
                Founded with a vision to transform education, Mother's Pride Hr Sec School has been at the forefront
                of academic excellence for decades. We have consistently evolved our curriculum
                and teaching methodologies to meet the changing needs of students and the global
                community.
              </p>
              <p className="text-gray-700 mb-4">
                Our commitment to providing quality education has resulted in thousands of successful
                graduates who have made significant contributions to their fields. We take pride in
                our diverse community of students, faculty, and staff who work together to create
                an environment of learning and growth.
              </p>
              <p className="text-gray-700">
                Today, we continue to innovate and adapt, ensuring that our students receive the
                best possible education and are well-prepared for the challenges and opportunities
                of the future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { label: 'Students', value: '5000+' },
              { label: 'Faculty Members', value: '200+' },
              { label: 'Courses', value: '50+' },
              { label: 'Years of Excellence', value: '25+' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl shadow-card border border-gray-50 p-8"
              >
                <div className="text-3xl md:text-4xl font-heading font-bold text-primary-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

