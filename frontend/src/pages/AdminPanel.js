import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  FiRefreshCw,
  FiPlus,
  FiTrash2,
  FiBookOpen,
  FiMail,
  FiUsers,
  FiCheckCircle,
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const tabs = [
  { key: 'news', label: 'News Manager', icon: FiBookOpen },
  { key: 'enrollments', label: 'Course Enrollments', icon: FiUsers },
  { key: 'contacts', label: 'Talk to School Leads', icon: FiMail },
];

const initialNewsForm = {
  title: '',
  content: '',
  author: '',
  category: 'general',
  featured: false,
  image: '',
};

const AdminPanel = ({ defaultTab = 'news' }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState(defaultTab);
  const [newsForm, setNewsForm] = useState(initialNewsForm);
  const [newsList, setNewsList] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [contactEntries, setContactEntries] = useState([]);
  const [savingNews, setSavingNews] = useState(false);
  const [banner, setBanner] = useState({ type: '', message: '' });
  const [fetching, setFetching] = useState({
    news: false,
    enrollments: false,
    contacts: false,
  });

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

  useEffect(() => {
    if (loading) return;
    if (!isAuthenticated) {
      navigate('/login');
    } else if (!isAdmin) {
      navigate('/dashboard');
    }
  }, [loading, isAuthenticated, isAdmin, navigate]);

  useEffect(() => {
    if (isAuthenticated && isAdmin) {
      fetchNews();
      fetchEnrollments();
      fetchContacts();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, isAdmin]);

  const showBanner = (type, message) => {
    setBanner({ type, message });
    setTimeout(() => setBanner({ type: '', message: '' }), 4000);
  };

  const fetchNews = async () => {
    setFetching((prev) => ({ ...prev, news: true }));
    try {
      const res = await axios.get('http://localhost:5000/api/news');
      setNewsList(res.data);
    } catch (error) {
      showBanner('error', error.response?.data?.message || 'Failed to load news');
    } finally {
      setFetching((prev) => ({ ...prev, news: false }));
    }
  };

  const fetchEnrollments = async () => {
    setFetching((prev) => ({ ...prev, enrollments: true }));
    try {
      const res = await axios.get('http://localhost:5000/api/enrollments');
      setEnrollments(res.data);
    } catch (error) {
      showBanner('error', error.response?.data?.message || 'Failed to load enrollments');
    } finally {
      setFetching((prev) => ({ ...prev, enrollments: false }));
    }
  };

  const fetchContacts = async () => {
    setFetching((prev) => ({ ...prev, contacts: true }));
    try {
      const res = await axios.get('http://localhost:5000/api/contact?type=talk-to-school');
      setContactEntries(res.data);
    } catch (error) {
      showBanner('error', error.response?.data?.message || 'Failed to load contacts');
    } finally {
      setFetching((prev) => ({ ...prev, contacts: false }));
    }
  };

  const handleNewsChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewsForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleNewsSubmit = async (e) => {
    e.preventDefault();
    setSavingNews(true);
    try {
      await axios.post('http://localhost:5000/api/news', newsForm);
      showBanner('success', 'News created successfully');
      setNewsForm(initialNewsForm);
      fetchNews();
    } catch (error) {
      showBanner('error', error.response?.data?.message || 'Failed to save news');
    } finally {
      setSavingNews(false);
    }
  };

  const deleteNews = async (id) => {
    if (!window.confirm('Delete this news item?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/news/${id}`);
      showBanner('success', 'News deleted');
      fetchNews();
    } catch (error) {
      showBanner('error', error.response?.data?.message || 'Failed to delete news');
    }
  };

  const updateEnrollmentStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/enrollments/${id}/status`, { status });
      showBanner('success', 'Enrollment updated');
      setEnrollments((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status } : item))
      );
    } catch (error) {
      showBanner('error', error.response?.data?.message || 'Failed to update enrollment');
    }
  };

  const updateContactStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/contact/${id}`, { status });
      showBanner('success', 'Lead status updated');
      setContactEntries((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status } : item))
      );
    } catch (error) {
      showBanner('error', error.response?.data?.message || 'Failed to update lead');
    }
  };

  const formatDate = (value) => {
    if (!value) return '';
    return new Date(value).toLocaleString();
  };

  const pageTitle = useMemo(() => {
    const current = tabs.find((tab) => tab.key === activeTab);
    return current ? current.label : 'Admin Panel';
  }, [activeTab]);

  if (loading || !isAuthenticated || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-cream">
        <p className="text-lg text-brand-navy">Preparing admin panel...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div>
            <p className="section-eyebrow">Administration</p>
            <h1 className="text-4xl font-heading font-bold mt-2 text-brand-navy">{pageTitle}</h1>
            <p className="text-gray-600 mt-2">
              Manage website content, enrollment leads, and talk-to-school requests from one place.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-card border border-gray-100 p-4 flex items-center space-x-3">
            <FiCheckCircle className="text-primary-600 text-2xl" />
            <div>
              <p className="text-sm text-gray-500">Status</p>
              <p className="font-semibold text-brand-navy">All systems operational</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden">
          <div className="flex flex-wrap gap-2 border-b border-gray-100 bg-gray-50/70 px-4 py-3">
            {tabs.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`inline-flex items-center px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  activeTab === key
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'text-gray-600 hover:bg-white'
                }`}
              >
                <Icon className="mr-2" />
                {label}
              </button>
            ))}
          </div>

          {banner.message && (
            <div
              className={`px-4 py-3 ${
                banner.type === 'success'
                  ? 'bg-green-50 text-green-700'
                  : 'bg-red-50 text-red-700'
              }`}
            >
              {banner.message}
            </div>
          )}

          <div className="p-6">
            {activeTab === 'news' && (
              <div className="space-y-10">
                <form onSubmit={handleNewsSubmit} className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-heading font-semibold text-brand-navy">Add News</h2>
                      <p className="text-gray-500">Share updates, events, and announcements.</p>
                    </div>
                    <button
                      type="button"
                      onClick={fetchNews}
                      className="inline-flex items-center px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
                    >
                      <FiRefreshCw className={fetching.news ? 'animate-spin mr-2' : 'mr-2'} />
                      Refresh
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                      <input
                        type="text"
                        name="title"
                        required
                        value={newsForm.title}
                        onChange={handleNewsChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Author *</label>
                      <input
                        type="text"
                        name="author"
                        required
                        value={newsForm.author}
                        onChange={handleNewsChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                      <select
                        name="category"
                        value={newsForm.category}
                        onChange={handleNewsChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="general">General</option>
                        <option value="announcement">Announcement</option>
                        <option value="event">Event</option>
                        <option value="achievement">Achievement</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
                      <input
                        type="text"
                        name="image"
                        value={newsForm.image}
                        onChange={handleNewsChange}
                        placeholder="https://example.com/image.jpg"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Content *</label>
                    <textarea
                      name="content"
                      rows="5"
                      required
                      value={newsForm.content}
                      onChange={handleNewsChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    ></textarea>
                  </div>

                  <div className="flex items-center space-x-3">
                    <input
                      id="featured"
                      name="featured"
                      type="checkbox"
                      checked={newsForm.featured}
                      onChange={handleNewsChange}
                      className="h-5 w-5 text-primary-600"
                    />
                    <label htmlFor="featured" className="text-sm font-medium text-gray-700">
                      Feature on homepage
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={savingNews}
                    className="inline-flex items-center bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition disabled:opacity-60"
                  >
                    <FiPlus className="mr-2" />
                    {savingNews ? 'Saving...' : 'Publish News'}
                  </button>
                </form>

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-heading font-semibold text-brand-navy">
                      Latest News ({newsList.length})
                    </h3>
                    <button
                      onClick={fetchNews}
                      className="inline-flex items-center px-3 py-2 text-sm rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
                    >
                      <FiRefreshCw className={fetching.news ? 'animate-spin mr-2' : 'mr-2'} />
                      Refresh
                    </button>
                  </div>
                  <div className="space-y-4">
                    {newsList.map((item) => (
                      <div
                        key={item._id}
                        className="border border-gray-100 rounded-2xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                      >
                        <div>
                          <p className="text-lg font-semibold text-brand-navy">{item.title}</p>
                          <p className="text-sm text-gray-500">
                            {item.category} • {formatDate(item.createdAt)}
                          </p>
                          {item.featured && (
                            <span className="inline-flex mt-2 text-xs font-semibold uppercase tracking-wide bg-primary-50 text-primary-700 px-2 py-1 rounded">
                              Featured
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => deleteNews(item._id)}
                          className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold text-red-600 border border-red-200 hover:bg-red-50"
                        >
                          <FiTrash2 className="mr-2" />
                          Delete
                        </button>
                      </div>
                    ))}
                    {!newsList.length && (
                      <p className="text-gray-500 text-center py-6">No news yet. Add your first update!</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'enrollments' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-heading font-semibold text-brand-navy">
                      Enrollment Leads
                    </h2>
                    <p className="text-gray-500">Review and update the status of enrollment requests.</p>
                  </div>
                  <button
                    onClick={fetchEnrollments}
                    className="inline-flex items-center px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
                  >
                    <FiRefreshCw className={fetching.enrollments ? 'animate-spin mr-2' : 'mr-2'} />
                    Refresh
                  </button>
                </div>
                <div className="space-y-4">
                  {enrollments.map((entry) => (
                    <div
                      key={entry._id}
                      className="border border-gray-100 rounded-2xl p-4 grid grid-cols-1 md:grid-cols-[1.5fr,1fr,auto] gap-4"
                    >
                      <div>
                        <p className="text-lg font-semibold text-brand-navy">
                          {entry.studentName} • {entry.courseTitle}
                        </p>
                        <p className="text-sm text-gray-500">{entry.email} · {entry.phone}</p>
                        {entry.message && (
                          <p className="text-gray-600 mt-2 text-sm">
                            “{entry.message}”
                          </p>
                        )}
                        <p className="text-xs text-gray-500 mt-1">
                          Submitted {formatDate(entry.createdAt)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-600">Preferred Start</p>
                        <p className="text-gray-800">
                          {entry.preferredStart ? entry.preferredStart : 'Not specified'}
                        </p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <select
                          value={entry.status}
                          onChange={(e) => updateEnrollmentStatus(entry._id, e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                        >
                          <option value="pending">Pending</option>
                          <option value="contacted">Contacted</option>
                          <option value="enrolled">Enrolled</option>
                          <option value="rejected">Rejected</option>
                        </select>
                        <span className="text-xs text-gray-500 text-center">
                          Status updates sync instantly
                        </span>
                      </div>
                    </div>
                  ))}
                  {!enrollments.length && (
                    <p className="text-gray-500 text-center py-6">
                      No enrollment submissions yet. Once students submit the form, they will appear here.
                    </p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'contacts' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-heading font-semibold text-brand-navy">
                      Talk to School Leads
                    </h2>
                    <p className="text-gray-500">
                      Manage inquiries submitted via the talk-to-school form.
                    </p>
                  </div>
                  <button
                    onClick={fetchContacts}
                    className="inline-flex items-center px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
                  >
                    <FiRefreshCw className={fetching.contacts ? 'animate-spin mr-2' : 'mr-2'} />
                    Refresh
                  </button>
                </div>
                <div className="space-y-4">
                  {contactEntries.map((entry) => (
                    <div
                      key={entry._id}
                      className="border border-gray-100 rounded-2xl p-4 grid grid-cols-1 md:grid-cols-[2fr,auto] gap-4"
                    >
                      <div>
                        <p className="text-lg font-semibold text-brand-navy">
                          {entry.name} • {entry.subject}
                        </p>
                        <p className="text-sm text-gray-500">
                          {entry.email} · {entry.phone}
                        </p>
                        <p className="text-gray-600 mt-2 text-sm">
                          “{entry.message}”
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Submitted {formatDate(entry.createdAt)}
                        </p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <select
                          value={entry.status}
                          onChange={(e) => updateContactStatus(entry._id, e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                        >
                          <option value="pending">Pending</option>
                          <option value="read">Read</option>
                          <option value="replied">Replied</option>
                        </select>
                        <span className="text-xs text-gray-500 text-center">
                          Track outreach progress
                        </span>
                      </div>
                    </div>
                  ))}
                  {!contactEntries.length && (
                    <p className="text-gray-500 text-center py-6">
                      No talk-to-school submissions yet. Leads will appear as soon as families reach out.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;







