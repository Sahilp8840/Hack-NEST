
import React, { useState } from 'react';
import { LogoIcon } from './Icons';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = ['Problems', 'Contests', 'Discuss', 'Interview'];

  return (
    <header className="absolute top-0 left-0 w-full z-30 text-white bg-transparent">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2 text-2xl font-bold">
            <LogoIcon className="w-8 h-8 text-purple-400" />
            <span>HackNest</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:grow">
            <ul className="flex grow justify-center flex-wrap items-center space-x-8">
              {navLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="font-medium hover:text-purple-300 transition duration-150 ease-in-out">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Auth buttons */}
          <div className="hidden md:flex items-center space-x-2">
            <a href="#" className="px-4 py-2 rounded-md font-medium hover:bg-white/10 transition duration-150 ease-in-out">
              Log in
            </a>
            <a href="#" className="px-4 py-2 rounded-md font-medium bg-white text-gray-900 hover:bg-gray-200 transition duration-150 ease-in-out">
              Sign up
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-[#1e143f] bg-opacity-95 backdrop-blur-sm">
          <ul className="flex flex-col items-center space-y-4 py-6">
            {navLinks.map((link) => (
              <li key={link}>
                <a href="#" className="font-medium hover:text-purple-300 transition duration-150 ease-in-out">
                  {link}
                </a>
              </li>
            ))}
            <li className='pt-4'>
              <a href="#" className="w-full text-center px-4 py-2 rounded-md font-medium hover:bg-white/10 transition duration-150 ease-in-out">
                Log in
              </a>
            </li>
            <li>
              <a href="#" className="w-full text-center px-4 py-2 rounded-md font-medium bg-white text-gray-900 hover:bg-gray-200 transition duration-150 ease-in-out">
                Sign up
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
