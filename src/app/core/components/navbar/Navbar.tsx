// components/Navbar.tsx
"use client";
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import { FaBars, FaTimes, FaUserCircle, FaUserShield } from 'react-icons/fa';
import Logo from '../../common/Logo';
import { useAuth } from '@/app/context/AuthContext';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';


function useMenu() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        closeMenu();
      }
    };

    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  return {
    menuOpen,
    toggleMenu,
    closeMenu,
    menuRef,
  };
}

const Navbar: React.FC = () => {
  const menu = useMenu();
  const { user, fetchUserData, logout } = useAuth();
  const router = useRouter()

  const navbarLinks = [
    { title: 'Home', url: '/' },
    { title: 'E-Book', url: '/ebook' },
    { title: 'About', url: '/about' },
    { title: 'Contact', url: '/contact' },
  ];

  const handleLinkClick = () => {
    menu.closeMenu();
  };

  const handleLogout = async () => {
    await logout();
    await fetchUserData();
    toast.success('Logout successful');
    router.push('/login');
  };

  return (
    <div className='relative'>
      {/* Desktop Navbar */}
      <nav className='lg:flex justify-between items-center py-2 px-12 gap-4 hidden md:hidden shadow-md'>
        <div className='flex-1 flex items-center justify-between gap-10'>
          <span className='flex gap-6 items-center'>
            <Logo className='pl-[49px]' />
          </span>
          <div className='flex text-base gap-6 pr-5 justify-center items-center'>
            {navbarLinks.map((link, index) => (
              <li key={link.title} className='list-none hover:shadow-md rounded-full'>
                <Link href={link.url}>
                  <span className={`py-1 px-3 font-medium text-base flex items-center`}>
                    {link.title}
                  </span>
                </Link>
              </li>
            ))}
            <li className='list-none'>
              {user ? (
                <Link href={'/profile'}>
                <div className='flex items-center'>
                  {user.role === 'admin' ? (
                    <FaUserShield className='text-gray-700' size={24} />
                  ) : (
                    <FaUserCircle className='text-gray-700' size={24} />
                  )}
                  <span className='ml-2'>{user.username}</span>
                  <button onClick={handleLogout} className='ml-4 text-red-500'>
                    Logout
                  </button>
                </div>
                </Link>
              ) : (
                <Link href={'/login'}>
                  <button className='bg-gradient-to-r from-[#8aaf2c] to-[#395429] text-white py-2 px-4 rounded'>
                    Log In
                  </button>
                </Link>
              )}
            </li>
          </div>
        </div>
      </nav>

      {/* Tablet/Mobile Navbar */}
      <div className='lg:hidden flex justify-between items-center bg-white p-5 shadow-md'>
        <div className='flex items-center gap-2'>
          <Logo />
        </div>
        <div onClick={menu.toggleMenu} className='cursor-pointer'>
          {menu.menuOpen ? <FaTimes size={30} /> : <FaBars size={30} />}
        </div>
      </div>

      {/* Mobile Menu */}
      {menu.menuOpen && (
        <div
          ref={menu.menuRef}
          className='absolute top-16 left-0 w-full bg-white shadow-lg'
        >
          <ul className='flex flex-col items-center py-4'>
            {navbarLinks.map((link) => (
              <li key={link.title} className='my-2'>
                <Link href={link.url}>
                  <span className='text-lg' onClick={handleLinkClick}>
                    {link.title}
                  </span>
                </Link>
              </li>
            ))}
            <li>
              {user ? (
                <div className='flex flex-col items-center'>
                  {user.role === 'admin' ? (
                    <FaUserShield className='text-gray-700' size={24} />
                  ) : (
                    <FaUserCircle className='text-gray-700' size={24} />
                  )}
                  <span className='mt-2'>{user.username}</span>
                  <button onClick={handleLogout} className='mt-2 text-red-500'>
                    Logout
                  </button>
                </div>
              ) : (
                <Link href={'/login'}>
                  <button className='bg-gradient-to-r from-[#8aaf2c] to-[#395429] text-white py-2 px-4 rounded'>
                    Log In
                  </button>
                </Link>
              )}
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
