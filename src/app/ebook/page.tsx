"use client"
import React, { useState } from 'react';
import { FiBookOpen, FiPlusCircle, FiSettings, FiEdit, FiTrash2, FiTag, FiUsers, FiSearch } from 'react-icons/fi';
import Link from 'next/link';

const EbookPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState<{ [key: string]: boolean }>({
    browse: false,
    create: false,
    manage: false,
    edit: false,
    delete: false,
  });

  const [ebookForm, setEbookForm] = useState({
    title: '',
    author: '',
    genre: '',
    description: '',
  });

  const openModal = (feature: string) => {
    setIsModalOpen(prev => ({ ...prev, [feature]: true }));
  };

  const closeModal = (feature: string) => {
    setIsModalOpen(prev => ({ ...prev, [feature]: false }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEbookForm(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log(ebookForm);
    // Close modal after submission
    closeModal('create');
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#f3f4f6] py-16 px-6 md:px-16">
        <div className="max-w-screen-xl mx-auto text-center">
          <h1 className="text-4xl font-semibold text-gray-800 mb-4">Welcome to Our Ebook Store</h1>
          <p className="text-lg text-gray-600 mb-8">Browse through a vast collection of ebooks across multiple genres. Find your next great read today!</p>
          <div className="flex justify-center gap-6">
            <Link href="#catalog">
              <button className="bg-[#4CAF50] text-white px-8 py-3 rounded-full shadow-md hover:bg-[#45a049] transition-all duration-300">
                Explore Catalog
              </button>
            </Link>
            <Link href="#search">
              <button className="bg-[#2196F3] text-white px-8 py-3 rounded-full shadow-md hover:bg-[#1976D2] transition-all duration-300">
                Search Ebooks
              </button>
            </Link>
          </div>
        </div>
      </section>
         {/* Ebook Categories Section */}
         <section id="catalog" className="py-16 bg-white">
        <div className="max-w-screen-xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-gray-800 mb-8">Browse Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {[{
              icon: <FiBookOpen />,
              title: 'Fiction',
              description: 'Engage with thrilling novels and storytelling.'
            }, {
              icon: <FiTag />,
              title: 'Non-Fiction',
              description: 'Discover knowledge with insightful reads.'
            }, {
              icon: <FiUsers />,
              title: 'Self-Help',
              description: 'Books that inspire personal growth.'
            }, {
              icon: <FiSearch />,
              title: 'Search',
              description: 'Find your next read with ease.'
            }].map(({ icon, title, description }, index) => (
              <div
                key={index}
                className="bg-white shadow-lg p-6 rounded-xl text-center hover:scale-105 transform transition-all duration-300"
              >
                <div className="text-4xl text-[#4CAF50] mb-4">{icon}</div>
                <h3 className="text-xl font-medium text-gray-800 mb-2">{title}</h3>
                <p className="text-gray-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ebook Features Section */}
      <section className="py-16 bg-white" id="features">
        <div className="max-w-screen-xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-gray-800 mb-8">Manage Your Ebooks</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {/* Browse Ebook Card */}
            <div className="bg-white shadow-lg p-6 rounded-xl text-center hover:scale-105 transform transition-all duration-300">
              <div className="text-4xl text-[#4CAF50] mb-4">
                <FiBookOpen />
              </div>
              <h3 className="text-xl font-medium text-gray-800 mb-2">Browse Ebooks</h3>
              <p className="text-gray-600">Explore our diverse collection of ebooks across genres.</p>
              <p className="text-gray-500 text-sm mt-2">Feature in development...</p>
              <button
                className="mt-4 bg-[#4CAF50] text-white px-6 py-2 rounded-full hover:bg-[#45a049] transition-all duration-300"
                onClick={() => openModal('browse')}
              >
                Click to Explore
              </button>
            </div>

            {/* Create Ebook Card */}
            <div className="bg-white shadow-lg p-6 rounded-xl text-center hover:scale-105 transform transition-all duration-300">
              <div className="text-4xl text-[#FF9800] mb-4">
                <FiPlusCircle />
              </div>
              <h3 className="text-xl font-medium text-gray-800 mb-2">Create Ebook</h3>
              <p className="text-gray-600">Easily upload and add new ebooks to the collection.</p>
              <p className="text-gray-500 text-sm mt-2">Feature in development...</p>
              <button
                className="mt-4 bg-[#FF9800] text-white px-6 py-2 rounded-full hover:bg-[#fb8c00] transition-all duration-300"
                onClick={() => openModal('create')}
              >
                Click to Create
              </button>
            </div>

            {/* Manage Ebook Card */}
            <div className="bg-white shadow-lg p-6 rounded-xl text-center hover:scale-105 transform transition-all duration-300">
              <div className="text-4xl text-[#2196F3] mb-4">
                <FiSettings />
              </div>
              <h3 className="text-xl font-medium text-gray-800 mb-2">Manage Ebooks</h3>
              <p className="text-gray-600">Organize and manage your uploaded ebooks with ease.</p>
              <p className="text-gray-500 text-sm mt-2">Feature in development...</p>
              <button
                className="mt-4 bg-[#2196F3] text-white px-6 py-2 rounded-full hover:bg-[#1976D2] transition-all duration-300"
                onClick={() => openModal('manage')}
              >
                Click to Manage
              </button>
            </div>

            {/* Edit Ebook Card */}
            <div className="bg-white shadow-lg p-6 rounded-xl text-center hover:scale-105 transform transition-all duration-300">
              <div className="text-4xl text-[#FF5722] mb-4">
                <FiEdit />
              </div>
              <h3 className="text-xl font-medium text-gray-800 mb-2">Edit Ebook</h3>
              <p className="text-gray-600">Modify ebook details such as title, author, or description.</p>
              <p className="text-gray-500 text-sm mt-2">Feature in development...</p>
              <button
                className="mt-4 bg-[#FF5722] text-white px-6 py-2 rounded-full hover:bg-[#e64a19] transition-all duration-300"
                onClick={() => openModal('edit')}
              >
                Click to Edit
              </button>
            </div>

            {/* Delete Ebook Card */}
            <div className="bg-white shadow-lg p-6 rounded-xl text-center hover:scale-105 transform transition-all duration-300">
              <div className="text-4xl text-[#F44336] mb-4">
                <FiTrash2 />
              </div>
              <h3 className="text-xl font-medium text-gray-800 mb-2">Delete Ebook</h3>
              <p className="text-gray-600">Remove ebooks from the collection permanently.</p>
              <p className="text-gray-500 text-sm mt-2">Feature in development...</p>
              <button
                className="mt-4 bg-[#F44336] text-white px-6 py-2 rounded-full hover:bg-[#d32f2f] transition-all duration-300"
                onClick={() => openModal('delete')}
              >
                Click to Delete
              </button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Books Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-screen-xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-gray-800 mb-8">Featured Books</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[{ title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', image: '/assets/images/book1.jpg' },
              { title: '1984', author: 'George Orwell', image: '/assets/images/book2.jpg' },
              { title: 'Moby Dick', author: 'Herman Melville', image: '/assets/images/book3.jpg' }
            ].map((book, index) => (
              <div key={index} className="bg-white shadow-lg rounded-lg overflow-hidden hover:scale-105 transform transition-all duration-300">
                <img src={book.image} alt={book.title} className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-gray-800">{book.title}</h3>
                  <p className="text-gray-600">by {book.author}</p>
                  <Link href={`/book/${book.title.replace(/\s+/g, '-').toLowerCase()}`}>
                    <button className="mt-4 bg-[#4CAF50] text-white px-6 py-2 rounded-full hover:bg-[#45a049] transform transition-all duration-300">
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search Ebooks Section */}
      <section id="search" className="py-16 bg-white">
        <div className="max-w-screen-xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-gray-800 mb-8">Search for Ebooks</h2>
          <div className="flex justify-center items-center gap-4">
            <input
              type="text"
              className="w-1/2 md:w-1/3 px-4 py-3 rounded-lg border border-gray-300"
              placeholder="Search for books, authors, or genres"
            />
            <button className="bg-[#2196F3] text-white px-8 py-3 rounded-full hover:bg-[#1976D2] transition-all duration-300">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-screen-xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-gray-800 mb-8">What Our Readers Say</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {[{ name: 'John Doe', feedback: 'An amazing collection of books that broadened my horizons.' },
              { name: 'Jane Smith', feedback: 'Perfect platform for book lovers. Highly recommend!' },
              { name: 'Mark Lee', feedback: 'Great variety and excellent user experience.' },
            ].map((testimonial, index) => (
              <div key={index} className="w-full sm:w-1/3 bg-white shadow-lg rounded-lg p-6">
                <p className="text-lg text-gray-700">{testimonial.feedback}</p>
                <div className="mt-4 font-semibold text-gray-800">{testimonial.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modals for each feature */}
      {Object.keys(isModalOpen).map((feature) =>
        isModalOpen[feature] ? (
          <div
            key={feature}
            className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center z-50"
            onClick={() => closeModal(feature)}
          >
            <div
              className="bg-white p-8 rounded-xl w-96"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                {feature.charAt(0).toUpperCase() + feature.slice(1)} Feature
              </h2>
              {feature === 'create' || feature === 'edit' ? (
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="block text-gray-600 mb-2" htmlFor="title">
                      Title
                    </label>
                    <input
                      type="text"
                      id="title"
                      name="title"
                      value={ebookForm.title}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-600 mb-2" htmlFor="author">
                      Author
                    </label>
                    <input
                      type="text"
                      id="author"
                      name="author"
                      value={ebookForm.author}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-600 mb-2" htmlFor="genre">
                      Genre
                    </label>
                    <input
                      type="text"
                      id="genre"
                      name="genre"
                      value={ebookForm.genre}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-600 mb-2" htmlFor="description">
                      Description
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      value={ebookForm.description}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div className="flex justify-between items-center">
                    <button
                      type="submit"
                      className="bg-[#2196F3] text-white px-6 py-2 rounded-full hover:bg-[#1976D2] transition-all duration-300"
                    >
                      Save
                    </button>
                    <button
                      className="bg-[#F44336] text-white px-6 py-2 rounded-full hover:bg-[#d32f2f] transition-all duration-300"
                      onClick={() => closeModal(feature)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <p className="text-gray-600 mb-4">
                  This feature is currently in development. Stay tuned for updates!
                </p>
              )}
              <button
                className="mt-4 bg-[#2196F3] text-white px-6 py-2 rounded-full hover:bg-[#1976D2] transition-all duration-300"
                onClick={() => closeModal(feature)}
              >
                Close
              </button>
            </div>
          </div>
        ) : null
      )}
    </div>
  );
};

export default EbookPage;
