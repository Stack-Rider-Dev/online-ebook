// context/AuthContext.tsx
"use client";
import React, { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

interface User {
  _id: string;
  username: string;
  role: 'admin' | 'user';
  email: string;
}

interface AuthContextType {
  user: User | null;
  fetchUserData: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  const fetchUserData = async () => {
    if (!user) {  // Fetch only if user data isn't already present
      try {
        const response = await axios.get('/api/users/user');
        setUser(response.data.data);
      } catch (error) {
        console.error('Failed to fetch user data:', error);
        setUser(null);
      }
    }
  };

  const logout = async () => {
    try {
      await axios.get('/api/users/logout');
      setUser(null);
      toast.success('Logout Success')
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  useEffect(() => {
    fetchUserData();  // Fetch user data on initial load
  }, []);

  return (
    <AuthContext.Provider value={{ user, fetchUserData, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
