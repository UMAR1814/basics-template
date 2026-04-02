import React, { useState } from 'react';

export default function Appbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-linear-to-b from-black/80 to-transparent backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold bg-linear-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
              Dev
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <a
              href="#hero"
              className="text-white hover:text-purple-400 transition duration-300 font-medium"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-white hover:text-purple-400 transition duration-300 font-medium"
            >
              About
            </a>
            <a
              href="#projects"
              className="text-white hover:text-purple-400 transition duration-300 font-medium"
            >
              Projects
            </a>
            <a
              href="#skills"
              className="text-white hover:text-purple-400 transition duration-300 font-medium"
            >
              Skills
            </a>
            <a
              href="#contact"
              className="text-white hover:text-purple-400 transition duration-300 font-medium"
            >
              Contact
            </a>
          </div>

          {/* CTA Button */}
          <button className="hidden md:block bg-linear-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300 transform hover:scale-105">
            Let's Talk
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <a href="#hero" className="block text-white hover:text-purple-400 py-2">Home</a>
            <a href="#about" className="block text-white hover:text-purple-400 py-2">About</a>
            <a href="#projects" className="block text-white hover:text-purple-400 py-2">Projects</a>
            <a href="#skills" className="block text-white hover:text-purple-400 py-2">Skills</a>
            <a href="#contact" className="block text-white hover:text-purple-400 py-2">Contact</a>
          </div>
        )}
      </div>
    </nav>
  );
}
