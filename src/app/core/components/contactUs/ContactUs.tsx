"use client";
import React from "react";
import Image from "next/image";
import ContactForm from "./ComtactForm";

const ContactUs: React.FC = () => {
  return (
    <div className="flex flex-col">
      <div className="bg-gradient-to-r from-[#8c9479] to-[#395429] text-white py-[52px] md:px-40 px-8 md:text-left">
        <h1 className="text-xl md:text-2xl lg:text-[30px] font-semibold">
          Contact Us
        </h1>
      </div>

      <div className="flex flex-col md:flex-row justify-between space-y-8 md:space-y-0 md:space-x-8 lg:mx-32 md:mx-10 mx-6 my-16">
        <div className="flex-1 space-y-5">
          <h2 className="text-2xl font-bold text-green-800">EE Books HQ</h2>
          <p className="text-lg text-gray-700">
            123 Book Haven Lane, Sector-5, Knowledge City, New York - 10001
          </p>
          <div className="flex items-center space-x-2">
            <Image
              src="/assets/logo/india.svg"
              width={32}
              height={24}
              alt="Country Flag"
            />
            <p className="text-lg text-green-800 underline">+1 234 567 890</p>
          </div>
          <div className="flex items-center space-x-2">
            <Image
              src="/assets/logo/us.svg"
              width={32}
              height={24}
              alt="Country Flag"
            />
            <p className="text-lg text-green-800 underline">+91 987 654 3210</p>
          </div>
          <button className="bg-white shadow-lg text-gray-800 py-3 px-8 rounded text-lg hover:bg-green-600 hover:text-white transition-colors">
            See Location
          </button>
        </div>
        <div className="flex-1 space-y-5">
          <h2 className="text-3xl font-semibold text-[#395429]">
            Careers at EE Books
          </h2>
          <p className="text-xl text-gray-700">
            Explore opportunities to join our passionate team.
          </p>
          <span className="flex my-4">
            <a
              href="mailto:contact@ebooks.com"
              className="underline text-xl text-[#395429]"
            >
              contact@ebooks.com
            </a>
          </span>
          <span className="flex">
            <button className="bg-white shadow-lg shadow-gray-300 text-gray-700 py-3 px-12 rounded mt-4 text-lg hover:bg-primary-color hover:text-white">
              Drop CV Here
            </button>
          </span>
        </div>
      </div>
      <div className="border-t border-gray-300 my-8"></div>

      <div className="flex flex-col lg:mx-32 md:mx-10 mx-6 mt-7">
        <h2 className="text-2xl font-bold text-green-800">Publishers and Organizations</h2>
        <p className="text-lg my-2 text-gray-700">
          Discover how we collaborate with publishers and organizations to
          spread knowledge.
        </p>

        <div className="flex flex-col md:flex-row justify-between space-y-8 md:space-y-0 md:space-x-8 mt-16 pb-10">
          <div className="flex-1 space-y-3">
            <h3 className="text-xl font-semibold text-green-800">Become an Author</h3>
            <p className="text-lg text-gray-700">
              Share your expertise and stories with our readers.
            </p>
            <a href="/become-author" className="text-green-800 underline text-lg">
              Learn More
            </a>
          </div>
          <div className="flex-1 space-y-3">
            <h3 className="text-xl font-semibold text-green-800">
              Corporate Book Programs
            </h3>
            <p className="text-lg text-gray-700">
              Partner with us to provide resources for your teams and
              organizations.
            </p>
            <a href="/corporate-programs" className="text-green-800 underline text-lg">
              Learn More
            </a>
          </div>
          <div className="flex-1 space-y-3">
            <h3 className="text-xl font-semibold text-green-800">
              EE Books Partner Program
            </h3>
            <p className="text-lg text-gray-700">
              Collaborate with us to enhance reading experiences worldwide.
            </p>
            <a href="/partner-program" className="text-green-800 underline text-lg">
              Learn More
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col bg-secondary-color bg-opacity-30 mt-12 pb-10">
        <div className="flex justify-center">
          <span className="text-white bg-primary-color px-3 text-[13px] mt-20 rounded-full">
            Schedule a meeting with us
          </span>
        </div>
        <h2 className="md:text-3xl text-xl font-semibold text-center my-5 text-[#395429]">
          Get in touch with our support team
        </h2>

        <ContactForm />
      </div>
    </div>
  );
};

export default ContactUs;
