import React, { useState, useEffect, useRef } from 'react';

// Import all sequence images
import frame1 from '../assets/sequence1/ezgif-frame-001.jpg';
import frame2 from '../assets/sequence1/ezgif-frame-002.jpg';
import frame3 from '../assets/sequence1/ezgif-frame-003.jpg';
import frame4 from '../assets/sequence1/ezgif-frame-004.jpg';
import frame5 from '../assets/sequence1/ezgif-frame-005.jpg';
import frame6 from '../assets/sequence1/ezgif-frame-006.jpg';
import frame7 from '../assets/sequence1/ezgif-frame-007.jpg';
import frame8 from '../assets/sequence1/ezgif-frame-008.jpg';
import frame9 from '../assets/sequence1/ezgif-frame-009.jpg';
import frame10 from '../assets/sequence1/ezgif-frame-010.jpg';
import frame11 from '../assets/sequence1/ezgif-frame-011.jpg';
import frame12 from '../assets/sequence1/ezgif-frame-012.jpg';
import frame13 from '../assets/sequence1/ezgif-frame-013.jpg';
import frame14 from '../assets/sequence1/ezgif-frame-014.jpg';
import frame15 from '../assets/sequence1/ezgif-frame-015.jpg';
import frame16 from '../assets/sequence1/ezgif-frame-016.jpg';
import frame17 from '../assets/sequence1/ezgif-frame-017.jpg';
import frame18 from '../assets/sequence1/ezgif-frame-018.jpg';
import frame19 from '../assets/sequence1/ezgif-frame-019.jpg';
import frame20 from '../assets/sequence1/ezgif-frame-020.jpg';
import frame21 from '../assets/sequence1/ezgif-frame-021.jpg';
import frame22 from '../assets/sequence1/ezgif-frame-022.jpg';
import frame23 from '../assets/sequence1/ezgif-frame-023.jpg';
import frame24 from '../assets/sequence1/ezgif-frame-024.jpg';
import frame25 from '../assets/sequence1/ezgif-frame-025.jpg';
import frame26 from '../assets/sequence1/ezgif-frame-026.jpg';
import frame27 from '../assets/sequence1/ezgif-frame-027.jpg';
import frame28 from '../assets/sequence1/ezgif-frame-028.jpg';
import frame29 from '../assets/sequence1/ezgif-frame-029.jpg';
import frame30 from '../assets/sequence1/ezgif-frame-030.jpg';
import frame31 from '../assets/sequence1/ezgif-frame-031.jpg';
import frame32 from '../assets/sequence1/ezgif-frame-032.jpg';
import frame33 from '../assets/sequence1/ezgif-frame-033.jpg';
import frame34 from '../assets/sequence1/ezgif-frame-034.jpg';
import frame35 from '../assets/sequence1/ezgif-frame-035.jpg';
import frame36 from '../assets/sequence1/ezgif-frame-036.jpg';
import frame37 from '../assets/sequence1/ezgif-frame-037.jpg';
import frame38 from '../assets/sequence1/ezgif-frame-038.jpg';
import frame39 from '../assets/sequence1/ezgif-frame-039.jpg';
import frame40 from '../assets/sequence1/ezgif-frame-040.jpg';
import frame41 from '../assets/sequence1/ezgif-frame-041.jpg';
import frame42 from '../assets/sequence1/ezgif-frame-042.jpg';
import frame43 from '../assets/sequence1/ezgif-frame-043.jpg';
import frame44 from '../assets/sequence1/ezgif-frame-044.jpg';
import frame45 from '../assets/sequence1/ezgif-frame-045.jpg';
import frame46 from '../assets/sequence1/ezgif-frame-046.jpg';

const frames = [
  frame1, frame2, frame3, frame4, frame5, frame6, frame7, frame8, frame9, frame10,
  frame11, frame12, frame13, frame14, frame15, frame16, frame17, frame18, frame19, frame20,
  frame21, frame22, frame23, frame24, frame25, frame26, frame27, frame28, frame29, frame30,
  frame31, frame32, frame33, frame34, frame35, frame36, frame37, frame38, frame39, frame40,
  frame41, frame42, frame43, frame44, frame45, frame46
];

export default function Hero() {
  const [currentFrame, setCurrentFrame] = useState(0);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;

      const heroElement = heroRef.current;
      const heroRect = heroElement.getBoundingClientRect();
      const heroHeight = heroElement.offsetHeight;
      const windowHeight = window.innerHeight;

      // Calculate scroll progress within the hero section
      // When hero top is at window top = 0, when hero bottom is at window top = 1
      let progress = 0;

      if (heroRect.top <= 0 && heroRect.bottom >= windowHeight) {
        // Hero section is larger than viewport
        progress = Math.abs(heroRect.top) / (heroHeight - windowHeight);
      } else if (heroRect.top <= windowHeight && heroRect.bottom >= 0) {
        // Hero section is entering/exiting viewport
        if (heroRect.bottom > 0) {
          progress = Math.max(0, Math.abs(heroRect.top) / heroHeight);
        }
      }

      progress = Math.min(1, Math.max(0, progress));
      const frameIndex = Math.floor(progress * (frames.length - 1));
      setCurrentFrame(frameIndex);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={heroRef} id="hero" className="relative w-full min-h-screen overflow-hidden">
      {/* Background Image with transition */}
      <div className="absolute inset-0">
        <img
          src={frames[currentFrame]}
          alt="Hero Background"
          className="w-full h-full object-cover transition-opacity duration-300"
        />
        {/* Overlay gradient for text readability */}
        <div className="absolute inset-0 bg-linear-to-b from-black/40 via-transparent to-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Animated Badge */}
          <div className="mb-8 inline-block">
            <div className="px-4 py-2 rounded-full border border-purple-400/30 bg-purple-400/10 backdrop-blur-md">
              <p className="text-purple-300 text-sm font-semibold tracking-wider">
                Welcome to my digital creations
              </p>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Full Stack
            <br />
            <span className="bg-linear-to-r from-purple-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
              Developer
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Crafting beautiful, scalable MERN applications with cutting-edge technology.
            <br />
            From stunning UIs to robust backends, I build complete solutions.
          </p>

          {/* Tech Stack */}
          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {['MongoDB', 'Express', 'React', 'Node.js'].map((tech, idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium backdrop-blur-sm hover:bg-white/20 transition duration-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-8 py-4 bg-linear-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-bold rounded-lg transition duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/50">
              View My Work
            </button>
            <button className="px-8 py-4 border-2 border-white/30 hover:border-white/60 text-white font-bold rounded-lg transition duration-300 backdrop-blur-sm hover:bg-white/10">
              Get In Touch
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <div className="absolute bottom-4 right-4 text-white/50 text-sm font-mono hidden md:block">
        {Math.round((currentFrame / frames.length) * 100)}%
      </div>
    </div>
  );
}
