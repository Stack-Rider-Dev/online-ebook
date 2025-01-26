import Link from 'next/link';
import React from 'react';
import { FiBookOpen, FiUsers, FiAward } from 'react-icons/fi';

const HeroComponent: React.FC = () => {
  return (
    <div className="relative bg-gradient-to-br from-[#ffffff] via-[#f5f5f5] to-[#eaeaea] px-8 md:px-16 lg:px-24 py-12 lg:py-20 shadow rounded-lg overflow-hidden">
      {/* Decorative Background Shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-8 left-8 w-80 h-80 bg-[#d1d1d1] rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-8 right-8 w-64 h-64 bg-[#c1c1c1] rounded-full blur-2xl opacity-20"></div>
      </div>

      <div className="relative flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Left Content */}
        <div className="w-full lg:w-6/12 flex flex-col space-y-6">
          <div className="text-sm md:text-base text-[#444] font-medium uppercase tracking-widest">
            Discover Your Next Favorite Book
          </div>
          <div className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight">
            <span className="bg-gradient-to-r from-[#555555] to-[#999999] bg-clip-text text-transparent">
              Expand Your Knowledge
            </span>{' '}
            with EE Books
          </div>
          <div className="text-md md:text-lg text-gray-700 leading-relaxed">
            Explore our curated collection of books that ignite imagination, empower learning, and broaden perspectives.
          </div>
          <div>
            <Link href="#catalog">
              <button className="bg-[#333333] text-white px-8 py-3 rounded-full shadow hover:bg-[#555555] hover:scale-105 transform transition-all duration-300">
                Browse Catalog
              </button>
            </Link>
          </div>
        </div>

        {/* Right Content */}
        <div className="w-full lg:w-6/12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex justify-center lg:w-6/12">
          <img
              src="/assets/images/hero.png"
              alt="Hero"
              className="w-[85%] h-auto rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6 lg:w-6/12">
            {[
              {
                icon: <FiBookOpen />,
                title: 'Extensive Library',
                description: 'Access a wide range of books across genres.',
              },
              {
                icon: <FiUsers />,
                title: 'Community Insights',
                description: 'Join a like-minded reader community.',
              },
              {
                icon: <FiAward />,
                title: 'Curated Recommendations',
                description: 'Get expert picks tailored to your preferences.',
              },
            ].map(({ icon, title, description }, index) => (
              <div
                key={index}
                className="flex items-center space-x-4 bg-white bg-opacity-90 px-6 py-5 rounded-lg shadow hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                <div className="text-[#333333] text-2xl">{icon}</div>
                <div>
                  <div className="text-lg font-medium text-gray-800">{title}</div>
                  <div className="text-sm text-gray-600">{description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroComponent;
