import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import { highlights } from '../data/highlights';

const FeatureDetail = () => {
  const { slug } = useParams();
  const feature = highlights.find((item) => item.slug === slug);

  if (!feature) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-3xl font-heading font-bold text-brand-navy mb-4">
          Feature not found
        </h1>
        <p className="text-gray-600 mb-8">
          The highlight you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center cta-gradient px-6 py-3 rounded-lg font-semibold shadow-lg"
        >
          <FiArrowLeft className="mr-2" />
          Back to Home
        </Link>
      </div>
    );
  }

  const Icon = feature.icon;

  return (
    <div className="bg-brand-cream min-h-screen">
      <div className="max-w-5xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 mb-6"
        >
          <FiArrowLeft className="mr-2" />
          Back to Home
        </Link>
        <div className="bg-white rounded-3xl shadow-card p-8 md:p-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-primary-50 border border-primary-100 flex items-center justify-center">
                <Icon className="text-primary-600 text-3xl" />
              </div>
              <div>
                <span className="section-eyebrow text-brand-charcoal">{feature.badge}</span>
                <h1 className="text-4xl font-heading font-bold text-brand-navy mt-2">
                  {feature.title}
                </h1>
                <p className="text-lg text-gray-600 mt-2">{feature.excerpt}</p>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center cta-gradient px-6 py-3 rounded-xl font-semibold shadow-lg"
            >
              Talk to Us
              <FiArrowRight className="ml-2" />
            </Link>
          </div>

          <p className="text-lg text-brand-charcoal leading-relaxed mb-10">{feature.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {feature.bullets.map((point, idx) => (
              <div key={idx} className="p-5 rounded-2xl border border-gray-100 card-gradient shadow-sm">
                <span className="text-primary-600 font-semibold">0{idx + 1}</span>
                <p className="text-brand-charcoal mt-2">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureDetail;


