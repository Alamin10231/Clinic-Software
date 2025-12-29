import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Outlet, useLocation } from 'react-router';
import bgimage from '../assets/images/image 1.png';

export default function MainLayout() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isHeader = location.pathname === '/header';

  return (
    <div>
      {/* HOME PAGE */}
      {isHome || isHeader ? (
        <div className="relative w-full h-[800px] md:h-[700px] lg:h-[850px]">
          {/* Background Image */}
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: `url(${bgimage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />

          {/* Blur Overlay */}
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white/20 to-transparent backdrop-blur-[3px] z-0 pointer-events-none" />

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div>
              <Navbar />
              <div className="max-w-7xl mx-auto">
                <Outlet />
              </div>
            </div>
            <Footer />
          </div>
        </div>
      ) : (
        /* OTHER PAGES */
        <>
          <Navbar />
          <Outlet />
        </>
      )}
    </div>
  );
}
