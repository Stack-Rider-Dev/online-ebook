import React from 'react';

const AboutComponent: React.FC = () => {
  return (
    <div className="flex flex-col space-y-12">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-[#333333] via-[#444444] to-[#555555] text-white py-20 px-6 text-center">
        <div className="absolute inset-0 bg-gradient-to-r from-[#6b705c] to-[#555555] opacity-50"></div>
        <h1 className="relative text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
          Shaping Minds, One Book at a Time
        </h1>
        <p className="relative mt-4 text-lg md:text-xl lg:text-2xl font-light">
          Empowering Knowledge and Inspiring a Love for Reading
        </p>
      </div>

      {/* About Us Section */}
      <div className="py-12 px-6 flex flex-col md:flex-row items-center justify-between mx-auto max-w-6xl space-y-6 md:space-y-0">
        <div className="w-full md:w-1/2 md:pr-8 text-left">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#333333]">
            About EE Books
          </h2>
          <p className="text-base mb-6 text-gray-700 leading-relaxed">
            EE Books is your gateway to a world of knowledge and discovery. We specialize in curating a vast collection of books across diverse genres, catering to readers of all ages and interests. 
          </p>
          <p className="text-base mb-6 text-gray-700 leading-relaxed">
            From timeless classics to the latest releases, EE Books is a haven for book enthusiasts, offering an immersive reading experience enhanced by personalized recommendations and an engaging community of readers.
          </p>
        </div>
        <div className="w-full md:w-1/2 md:pl-8 mt-6 md:mt-0">
          <img src="/assets/images/about1.png" alt="EE Books Community" className="w-full h-auto object-cover rounded-lg shadow" />
        </div>
      </div>

      {/* Company Section */}
      <div className="py-12 px-6 flex flex-col md:flex-row items-center justify-between mx-auto max-w-6xl space-y-6 md:space-y-0">
        <div className="w-full md:w-1/2 md:pr-8 mt-6 md:mt-0">
          <img src="/assets/images/about2.png" alt="EE Books Library" className="w-full h-auto object-cover rounded-lg shadow" />
        </div>
        <div className="w-full md:w-1/2 md:pr-8 text-left">
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-[#333333]">
            Who We Are
          </h3>
          <p className="text-base mb-6 text-gray-700 leading-relaxed">
            Since our inception in 2015, EE Books has grown from a small local bookstore to a global platform for book lovers. With a team of passionate individuals, we are committed to fostering a culture of reading and lifelong learning.
          </p>
          <div className="border-t border-gray-300 pt-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-[#333333]">
              Connecting Through Stories
            </h3>
            <p className="text-base text-gray-700 leading-relaxed">
              At EE Books, we believe in the power of stories to connect people and inspire change. Our mission is to make books accessible to everyone, bridging gaps and bringing people closer through shared experiences and ideas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutComponent;
