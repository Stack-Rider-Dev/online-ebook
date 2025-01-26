"use client";
import { Errors, FormData } from '@/app/types/types';
import React, { useState, ChangeEvent, FormEvent } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast'; // To display success message

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    contactNumber: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState<Errors>({
    contactNumber: '',
    email: '',
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Validation logic here (same as in your original code)
    // ...
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      // Submit form data to the API
      const response = await axios.post("/api/contact", formData);
      
      if (response.data.success) {
        // Display toast message on success
        toast.success("Response recorded");

        // Clear form fields after submission
        setFormData({
          firstName: '',
          lastName: '',
          contactNumber: '',
          email: '',
          message: '',
        });
      }
    } catch (error: any) {
      console.error("Failed to submit the form", error);
      toast.error("Failed to submit the form");
    }
  };


  return (
    <form onSubmit={handleSubmit} className="space-y-4 lg:mx-[350px] md:mx-10 mx-6 mt-5">
      <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6">
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          className="flex-1 p-3 border border-gray-300 rounded"
          required
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          className="flex-1 p-3 border border-gray-300 rounded"
          required
        />
      </div>
      <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6">
        <div className="flex-1">
          <input
            type="text"
            name="contactNumber"
            placeholder="Contact Number"
            value={formData.contactNumber}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded"
            required
          />
          {errors.contactNumber && <p className="text-red-500 text-sm">{errors.contactNumber}</p>}
        </div>
        <div className="flex-1">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded"
            required
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
        </div>
      </div>
      <textarea
        name="message"
        placeholder="Drop your message here"
        value={formData.message}
        onChange={handleChange}
        className="w-full p-2 border border-gray-300 rounded"
        required
      />
      <button
        type="submit"
        className="bg-primary-color hover:bg-secondary-color text-white py-3 px-4 rounded w-full"
      >
        Send Message
      </button>
    </form>
  );
};

export default ContactForm;
