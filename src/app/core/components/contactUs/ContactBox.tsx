import Link from 'next/link';
import React from 'react';

const ContactBox = () => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-16 py-10 md:py-8 mx-4 lg:mx-24 my-10 rounded-lg shadow-lg bg-gradient-to-r from-[#4CAF50] to-[#388E3C] transition-transform duration-300 transform hover:scale-[1.02]">
      <div className="text-center md:text-left mb-6 md:mb-0">
        <h3 className="text-white text-lg md:text-xl lg:text-2xl font-semibold mb-2">
          Enhance Your Expertise with
        </h3>
        <p className="text-white text-base md:text-lg font-light">
          Discover our comprehensive courses designed to elevate your career and skills.
        </p>
      </div>
      <Link href={'/contact'}>
        <button className="bg-white text-[#388E3C] font-semibold py-3 px-6 md:py-3 md:px-8 rounded-full text-base md:text-lg shadow-lg transition-transform transform hover:bg-[#388E3C] hover:text-white hover:shadow-xl">
          Get in Touch
        </button>
      </Link>
    </div>
  );
};

export default ContactBox;
