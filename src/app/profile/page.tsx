"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaSignOutAlt } from "react-icons/fa";
import PopupModal from "../core/common/PopupModal";
import { useAuth } from "../context/AuthContext";

const UserProfile: React.FC = () => {
  const router = useRouter();
  const { user, logout, fetchUserData } = useAuth();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  useEffect(() => {
    const loadUserData = async () => {
      await fetchUserData();
    };
    loadUserData();
  }, [fetchUserData]);

  const handleLogout = () => {
    setIsLogoutModalOpen(true);
  };

  const handleCloseLogoutModal = () => {
    setIsLogoutModalOpen(false);
  };

  const handleConfirmLogout = async () => {
    await logout();
    router.push("/login");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-gray-100 via-gray-200 to-gray-300 text-gray-800">
      <div className="w-full max-w-4xl p-8 bg-white shadow-lg rounded-lg">
        {/* Profile Section */}
        <div className="flex flex-col items-center space-y-6">
          <div className="w-24 h-24 bg-primary-color text-white rounded-full flex items-center justify-center text-2xl font-bold">
            {user?.username?.[0]?.toUpperCase() || "U"}
          </div>
          <h2 className="text-3xl font-bold text-gray-800">{user?.username || "Guest"}</h2>
          <div
            className={`px-4 py-2 rounded-full text-sm font-semibold ${
              user?.role === "admin"
                ? "bg-secondary-color/20 text-secondary-color"
                : "bg-primary-color/20 text-primary-color"
            }`}
          >
            {user?.role === "admin" ? "Admin" : "User"}
          </div>
          <div className="bg-gray-100 p-4 rounded-lg shadow w-full max-w-md">
            <h3 className="text-lg font-bold text-gray-800 mb-2">Account Information</h3>
            <p className="text-gray-600">
              <strong>Email:</strong> {user?.email || "N/A"}
            </p>
            <p className="text-gray-600">
              <strong>Role:</strong> {user?.role === "admin" ? "Administrator" : "Regular User"}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full max-w-md bg-red-600 hover:bg-red-500 text-white font-semibold py-3 rounded-lg shadow transition duration-200 flex items-center justify-center space-x-2"
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>

        {/* E-Books Section */}
        <div className="mt-10">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Explore Our E-Books</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Example Book Card */}
            <div className="flex flex-col bg-gray-100 p-4 rounded-lg shadow hover:shadow-lg transition">
              <div className="h-64 bg-gray-200 rounded-md">
              <img src="/assets/logo/books.png" alt='aa' className="w-full h- object-cover" />
              </div>
              <h4 className="text-lg font-semibold mt-4 text-gray-800">Bhagvat Geeta</h4>
              <p className="text-sm text-gray-600 mt-2">
                Discover the best practices in web development with this comprehensive guide.
              </p>
              <button className="mt-4 bg-primary-color text-white py-2 px-4 rounded-lg hover:bg-primary-color/90">
                Learn More
              </button>
            </div>
            <div className="flex flex-col bg-gray-100 p-4 rounded-lg shadow hover:shadow-lg transition">
            <div className="h-64 bg-gray-200 rounded-md">
              <img src="/assets/logo/books.png" alt='aa' className="w-full h- object-cover" />
              </div>
              <h4 className="text-lg font-semibold mt-4 text-gray-800">E-Book Title 2</h4>
              <p className="text-sm text-gray-600 mt-2">
                A deep dive into the latest cybersecurity trends and practices.
              </p>
              <button className="mt-4 bg-primary-color text-white py-2 px-4 rounded-lg hover:bg-primary-color/90">
                Learn More
              </button>
            </div>
            <div className="flex flex-col bg-gray-100 p-4 rounded-lg shadow hover:shadow-lg transition">
            <div className="h-64 bg-gray-200 rounded-md">
              <img src="/assets/logo/books.png" alt='aa' className="w-full h- object-cover" />
              </div>
              <h4 className="text-lg font-semibold mt-4 text-gray-800">E-Book Title 3</h4>
              <p className="text-sm text-gray-600 mt-2">
                Learn about modern JavaScript frameworks and their applications applicationsapplications.
              </p>
              <button className="mt-4 bg-primary-color text-white py-2 px-4 rounded-lg hover:bg-primary-color/90">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Logout Modal */}
      <PopupModal
        isOpen={isLogoutModalOpen}
        onClose={handleCloseLogoutModal}
        onConfirm={handleConfirmLogout}
        message="Are you sure you want to logout?"
      />
    </div>
  );
};

export default UserProfile;
