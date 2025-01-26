import React from 'react';
import { FiBook, FiUsers, FiTrendingUp, FiHeart } from 'react-icons/fi';

const OurValuesComponent: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-[#ffffff] via-[#f5f5f5] to-[#eaeaea] px-8 md:px-16 lg:px-24 py-12 lg:py-20 rounded-lg shadow">
      {/* Title Section */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Our Values
        </h2>
        <p className="text-md md:text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
          We are guided by values that shape our mission to make knowledge accessible, foster community, and promote growth for lifelong learning.
        </p>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {[
          {
            icon: <FiBook />,
            title: 'Knowledge',
            description:
              'We are dedicated to curating and sharing knowledge that enriches lives and inspires discovery.',
          },
          {
            icon: <FiUsers />,
            title: 'Community',
            description:
              'Building a connected community of readers, learners, and educators is at our core.',
          },
          {
            icon: <FiTrendingUp />,
            title: 'Growth',
            description:
              'We believe in empowering personal and professional growth through accessible learning resources.',
          },
          {
            icon: <FiHeart />,
            title: 'Passion',
            description:
              'Our passion for learning drives us to create meaningful and transformative experiences.',
          },
        ].map(({ icon, title, description }, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center bg-white p-8 rounded-lg shadow hover:shadow-xl transition-shadow duration-300 relative"
          >
            <div className="absolute -top-6 bg-[#333333] text-white p-3 rounded-full shadow-md">
              <div className="text-2xl">{icon}</div>
            </div>
            <h3 className="mt-10 text-lg font-medium text-gray-800 mb-3">
              {title}
            </h3>
            <p className="text-sm text-gray-600">{description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurValuesComponent;
