// src/pages/Blog.tsx

import React from 'react';
import TiltWrapper from '../components/TiltWrapper';

const Blog: React.FC = () => {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center py-[var(--page-top)] min-h-screen text-white">
      <div className="w-full px-12 md:px-24 lg:px-40 flex flex-col items-center justify-center text-center">
        <TiltWrapper
          maxTilt={4}
          transitionSpeed={1000}
          hoverScaleEffect
        >
          {/* Phones: sized to the screen, so "Coming" fits on its line. */}
          <h1 className="text-9xl phone:text-[min(17vw,8rem)] font-extrabold text-indigo-300 drop-shadow-xl">
            Coming Soon!
          </h1>
        </TiltWrapper>
      </div>
    </div>
  );
};

export default Blog;
