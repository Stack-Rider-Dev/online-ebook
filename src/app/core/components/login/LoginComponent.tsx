"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { AiFillEye, AiFillEyeInvisible } from 'react-icons/ai';

const LoginComponent = () => {
    const router = useRouter();
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [buttonDisabled, setButtonDisabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [passwordVisible, setPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const onLogin = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/login", user);
      console.log("login success", response.data);
      toast.success("Login Success");
      router.push("/profile");
    } catch (error: any) {
      console.log("Login failed", error.response?.data?.message || error.message);
      toast.error(error.response?.data?.message || error.message);
      setError(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.email.length > 0 && user.password.length > 0) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);
  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-secondary-color bg-fixed bg-cover bg-center"
         style={{ backgroundImage: 'url(/your-background-image.jpg)' }}>
      <div className="bg-white bg-opacity-80 p-8 rounded shadow-md w-full max-w-md ">
        <h1 className="text-3xl font-bold mb-4 ">{loading ? "Processing" : "User Login"}</h1>
        <form className="flex flex-col">
          <label htmlFor="email" className="text-sm font-medium text-gray-600 mb-1">
            Email
          </label>
          <input
            className="border border-gray-500 p-2 mb-4 rounded focus:outline-none focus:border-blue-500 bg-transparent"
            id="email"
            type="email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            placeholder="Enter your email"
          />

          <label htmlFor="password" className="text-sm font-medium text-gray-600 mb-1">
            Password
          </label>
          <div className="relative">
            <input
              className="border border-gray-500 p-2 mb-4 rounded focus:outline-none focus:border-blue-500 bg-transparent w-full"
              id="password"
              type={passwordVisible ? "text" : "password"}
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              placeholder="Enter your password"
            />
            <div 
              className="absolute right-3 top-3 cursor-pointer text-gray-600"
              onClick={togglePasswordVisibility}
            >
              {passwordVisible ? <AiFillEyeInvisible /> : <AiFillEye />}
            </div>
          </div>

          <button
            onClick={onLogin}
            className={`p-2 border rounded focus:outline-none transform transition duration-500 ${
              buttonDisabled || loading ? 'bg-gray-600 cursor-not-allowed' : 'bg-gray-900 text-white hover:bg-blue-600 hover:scale-105'
            }`}
            disabled={buttonDisabled || loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

          {error && <p className="text-red-500 mt-2">{error}</p>}

          <div className="mt-4 text-sm text-gray-600">
            <Link href="/signup" className="text-maincolor hover:underline">
              Don't have an account? Sign up here
            </Link>
          </div>
        </form>
      </div>
    </div>
    </>
  )
}

export default LoginComponent
