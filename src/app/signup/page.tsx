"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { AiFillEye, AiFillEyeInvisible } from 'react-icons/ai';

enum PasswordStrength {
  WEAK = "Weak",
  MEDIUM = "Medium",
  STRONG = "Strong"
}

const getPasswordStrength = (password: string): PasswordStrength => {
  if (password.length < 6) return PasswordStrength.WEAK;
  if (password.match(/[A-Z]/) && password.match(/[0-9]/) && password.length >= 8) return PasswordStrength.STRONG;
  return PasswordStrength.MEDIUM;
};

const SignupPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    username: ""
  });

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [buttonDisabled, setButtonDisabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [passwordStrength, setPasswordStrength] = useState<PasswordStrength>(PasswordStrength.WEAK);
  const [passwordMatch, setPasswordMatch] = useState<boolean | null>(null);

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  useEffect(() => {
    const { password, confirmPassword } = user;
    if (password) {
      setPasswordStrength(getPasswordStrength(password));
    }

    if (password && confirmPassword) {
      setPasswordMatch(password === confirmPassword);
    } else {
      setPasswordMatch(null);
    }

    setButtonDisabled(
      !user.email || !user.password || !user.username || !user.confirmPassword || password !== confirmPassword
    );
  }, [user]);

  const onSignup = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/signup", user);
      toast.success("Signup Success");
      router.push("/login");
    } catch (error: any) {
      if (error.response && error.response.status === 400) {
        setError(error.response.data.message || "Signup failed. Please check your input.");
      } else {
        setError("Signup failed. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-primary-color bg-opacity-30">
      <div className="bg-gray-300 p-8 rounded shadow-md w-full max-w-md">
        <h1 className="text-3xl font-bold mb-4">{loading ? "Processing..." : "User Signup"}</h1>
        <form onSubmit={onSignup} className="flex flex-col">
          <label htmlFor="username" className="text-sm font-medium text-gray-600 mb-1">Username</label>
          <input
            className="border border-gray-500 p-2 mb-4 rounded focus:outline-none focus:border-blue-500"
            id="username"
            type="text"
            value={user.username}
            onChange={(e) => setUser({ ...user, username: e.target.value })}
            placeholder="Enter your username"
            required
          />

          <label htmlFor="email" className="text-sm font-medium text-gray-600 mb-1">Email</label>
          <input
            className="border border-gray-500 p-2 mb-4 rounded focus:outline-none focus:border-blue-500"
            id="email"
            type="email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            placeholder="Enter your email"
            required
          />

          <label htmlFor="password" className="text-sm font-medium text-gray-600 mb-1">Password</label>
          <div className="relative mb-4">
            <input
              className="border border-gray-500 p-2 rounded focus:outline-none focus:border-blue-500 w-full"
              id="password"
              type={passwordVisible ? "text" : "password"}
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              placeholder="Enter your password"
              required
            />
            <div
              className="absolute right-3 top-3 cursor-pointer text-gray-600"
              onClick={togglePasswordVisibility}
            >
              {passwordVisible ? <AiFillEyeInvisible /> : <AiFillEye />}
            </div>
          </div>

          <div className="text-sm mb-4">
            Password Strength: <span className={`font-semibold ${passwordStrength === PasswordStrength.STRONG ? 'text-green-600' : passwordStrength === PasswordStrength.MEDIUM ? 'text-yellow-500' : 'text-red-500'}`}>{passwordStrength}</span>
          </div>

          <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-600 mb-1">Confirm Password</label>
          <div className="relative mb-4">
            <input
              className="border border-gray-500 p-2 rounded focus:outline-none focus:border-blue-500 w-full"
              id="confirmPassword"
              type={passwordVisible ? "text" : "password"}
              value={user.confirmPassword}
              onChange={(e) => setUser({ ...user, confirmPassword: e.target.value })}
              placeholder="Re-enter your password"
              required
            />
            <div
              className="absolute right-3 top-3 cursor-pointer text-gray-600"
              onClick={togglePasswordVisibility}
            >
              {passwordVisible ? <AiFillEyeInvisible /> : <AiFillEye />}
            </div>
          </div>

          <div className="text-sm mb-4">
            {passwordMatch === null ? "" : passwordMatch ? <span className="text-green-600">Passwords match</span> : <span className="text-red-500">Passwords do not match</span>}
          </div>

          <button
            onClick={onSignup}
            className={`p-2 border rounded focus:outline-none ${
              buttonDisabled || loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
            disabled={buttonDisabled || loading}
          >
            {buttonDisabled ? "Fill in all fields to register" : loading ? "Processing..." : "Register"}
          </button>

          {error && <p className="text-red-500 mt-2">{error}</p>}

          <div className="mt-4 text-sm text-gray-600">
            <Link href="/login" className="text-blue-600 hover:underline">
              Already signed up? Login here
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignupPage;
