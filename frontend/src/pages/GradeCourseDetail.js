import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiBookOpen, FiTrendingUp } from 'react-icons/fi';
import { gradeCourses } from '../data/gradeCourses';

const GradeCourseDetail = () => {
  const { slug } = useParams();
  const course = gradeCourses.find((g) => g.slug === slug);

  if (!course) {
    return (
      <div className="min-h-screen bg-brand-cream flex items-center justify-center px-4">
        <div className="max-w-xl text-center">
          <h1 className="text-3xl font-heading font-bold text-brand-navy mb-4">
            Course not found
          </h1>
          <p className="text-gray-600 mb-6">
            The class you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/courses"
            className="inline-flex items-center cta-gradient px-6 py-3 rounded-lg font-semibold shadow-lg"
          >
            <FiArrowLeft className="mr-2" />
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  const isSenior = course.grade === 'Class 11' || course.grade === 'Class 12';
  const Icon = isSenior ? FiTrendingUp : FiBookOpen;
  const discountPercent =
    course.originalPrice && course.originalPrice > course.price
      ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
      : null;

  return (
    <div className="bg-brand-cream min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/courses"
          className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 mb-6"
        >
          <FiArrowLeft className="mr-2" />
          Back to Courses
        </Link>

        <div className="bg-white rounded-3xl shadow-card border border-gray-50 p-8 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-primary-50 border border-primary-100 flex items-center justify-center text-primary-600">
                <Icon size={26} />
              </div>
              <div>
                <span className="section-eyebrow">{course.board}</span>
                <h1 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy mt-2">
                  {course.grade} Course Details
                </h1>
                <p className="text-gray-600 mt-2">{course.focus}</p>
                {course.price && (
                  <p className="mt-2 text-primary-700 font-semibold flex items-center gap-2 flex-wrap">
                    Fee:
                    {course.originalPrice && course.originalPrice > course.price && (
                      <span className="text-gray-400 line-through">
                        ₹{course.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                    <span>₹{course.price.toLocaleString('en-IN')}</span>
                    <span className="text-xs text-gray-500">(full academic year)</span>
                    {discountPercent ? (
                      <span className="text-green-600 text-sm font-semibold">
                        {discountPercent}% off
                      </span>
                    ) : null}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-3 text-sm text-gray-700 max-w-sm">
              <p>
                To enroll in <span className="font-semibold">{course.grade}</span>, please
                contact the school office. Our team will help you with admission forms,
                required documents, and fee payment.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center cta-gradient px-6 py-3 rounded-xl font-semibold shadow-lg"
              >
                Contact School for Admission
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[2fr,1fr] gap-8">
            <div>
              <h2 className="text-xl font-heading font-semibold text-brand-navy mb-2">
                Overview
              </h2>
              <p className="text-brand-charcoal mb-4">{course.overview}</p>
              <p className="text-gray-600 mb-6">
                <span className="font-semibold text-brand-navy">Course Duration:</span>{' '}
                {course.duration}
              </p>

              {course.dailySchedule && (
                <>
                  <h3 className="text-lg font-heading font-semibold text-brand-navy mb-3">
                    Daily Class Duration (Per Subject)
                  </h3>
                  <div className="overflow-hidden rounded-2xl border border-gray-100 mb-6">
                    <table className="min-w-full text-sm">
                      <thead className="bg-primary-50">
                        <tr>
                          <th className="text-left px-4 py-2 text-brand-navy font-semibold">
                            Subject
                          </th>
                          <th className="text-left px-4 py-2 text-brand-navy font-semibold">
                            Duration per day
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white">
                        {course.dailySchedule.map((slot) => (
                          <tr key={slot.subject} className="border-t border-gray-100">
                            <td className="px-4 py-2 text-gray-700">{slot.subject}</td>
                            <td className="px-4 py-2 text-gray-700">{slot.duration}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              <h3 className="text-lg font-heading font-semibold text-brand-navy mb-3">
                Subjects Covered
              </h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {course.subjects.map((subject) => (
                  <span
                    key={subject}
                    className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm border border-primary-100"
                  >
                    {subject}
                  </span>
                ))}
              </div>

              <h3 className="text-lg font-heading font-semibold text-brand-navy mb-3">
                Key Highlights
              </h3>
              <ul className="space-y-2 text-gray-700">
                {course.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="text-primary-600 mt-1">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="bg-brand-cream rounded-2xl border border-primary-50 p-5 space-y-4">
              <div>
                <h3 className="text-lg font-heading font-semibold text-brand-navy mb-1">
                  Enrolment & Fees
                </h3>
                <p className="text-gray-700 text-sm">{course.feeNote}</p>
              </div>
              <div className="text-sm text-gray-700 space-y-2">
                <p>• Flexible batch timings (morning & evening)</p>
                <p>• Regular parent meetings and performance reports</p>
                <p>• Access to digital notes and practice tests</p>
              </div>
              <Link
                to="/contact"
                className="block text-center cta-gradient px-4 py-2 rounded-lg font-semibold shadow-md"
              >
                Contact School to Enroll
              </Link>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GradeCourseDetail;


