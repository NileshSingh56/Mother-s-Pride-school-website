import React, { useMemo, useState } from 'react';
import { galleryImages } from '../data/galleryImages';

const Gallery = () => {
  const [filter, setFilter] = useState('all');

  const filteredGallery = useMemo(() => {
    if (filter === 'all') {
      return galleryImages;
    }
    return galleryImages.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Photo Gallery</h1>
          <p className="text-gray-600 text-lg">Explore moments from Mother's Pride Hr Sec School events and activities</p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded ${
              filter === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('event')}
            className={`px-4 py-2 rounded ${
              filter === 'event'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Events
          </button>
          <button
            onClick={() => setFilter('sports')}
            className={`px-4 py-2 rounded ${
              filter === 'sports'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Sports
          </button>
          <button
            onClick={() => setFilter('academic')}
            className={`px-4 py-2 rounded ${
              filter === 'academic'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Academic
          </button>
          <button
            onClick={() => setFilter('cultural')}
            className={`px-4 py-2 rounded ${
              filter === 'cultural'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Cultural
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition group"
            >
              <div className="relative h-64">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition flex items-center justify-center">
                  <span className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition">
                    {item.title}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredGallery.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No gallery items available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;

