import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import PublicNavbar from './PublicNavbar';
import Footer from './Footer';
import CommandPalette from '../common/CommandPalette';
import SupportChatbot from '../common/SupportChatbot';

const AppLayout = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Global Ctrl+K / Cmd+K search listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Check if route is public
  const isPublicRoute = ['/', '/login', '/register', '/contact', '/roadmap'].includes(location.pathname);

  if (isPublicRoute) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          backgroundColor: '#141419',
          color: '#F0F0F5'
        }}
      >
        <PublicNavbar />
        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
        <SupportChatbot />
      </div>
    );
  }

  // Dashboard / Portal Layout (Matching Screenshot Aesthetic)
  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        backgroundColor: '#141419',
        color: '#F0F0F5'
      }}
    >
      {/* Left Charcoal Sidebar */}
      <Sidebar
        isMobileOpen={mobileOpen}
        closeMobileMenu={() => setMobileOpen(false)}
      />

      {/* Main Right Column */}
      <div
        style={{
          flex: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          backgroundColor: '#141419'
        }}
      >
        {/* Top Header */}
        <Navbar
          onToggleMobile={() => setMobileOpen((prev) => !prev)}
          onOpenSearch={() => setSearchOpen(true)}
        />

        {/* Page Content Container */}
        <main
          style={{
            flex: 1,
            padding: '1.75rem',
            maxWidth: '1440px',
            width: '100%',
            margin: '0 auto',
            boxSizing: 'border-box'
          }}
        >
          {children}
        </main>

        {/* Global Search Palette */}
        <CommandPalette
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
        />
        <SupportChatbot />
      </div>
    </div>
  );
};

export default AppLayout;
