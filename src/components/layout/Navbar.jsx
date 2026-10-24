import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
  Search,
  Bell,
  Menu,
  Download,
  PlusCircle,
  LogOut,
  User,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useComplaints } from '../../context/ComplaintContext';
import { useNotifications } from '../../context/NotificationContext';
import { exportComplaintsToCSV } from '../../utils/complaintUtils';
import { useLanguage } from '../../context/LanguageContext';
import LanguageSelector from '../common/LanguageSelector';

const ROUTE_INFO = {
  '/dashboard': { breadcrumb: 'Home Dashboard', title: 'Citizen Dashboard' },
  '/report': { breadcrumb: 'Citizen Services', title: 'Report Grievance' },
  '/complaints': { breadcrumb: 'Grievance Tracking', title: 'My Complaints' },
  '/notifications': { breadcrumb: 'Alert Center', title: 'Notifications' },
  '/profile': { breadcrumb: 'Account Preferences', title: 'Profile & Settings' },
  '/admin/dashboard': { breadcrumb: 'Home Dashboard', title: 'Municipal Overview' },
  '/admin/complaints': { breadcrumb: 'Central Registry', title: 'Complaints Directory' },
  '/admin/settings': { breadcrumb: 'Platform Config', title: 'System Settings' },
};

const Navbar = ({ onToggleMobile, onOpenSearch }) => {
  const { user, logout } = useAuth();
  const { complaints } = useComplaints();
  const { notifications, unreadCount, markAsRead } = useNotifications();
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifDropdownOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const routeData = ROUTE_INFO[location.pathname] || {
    breadcrumb: 'CivicPulse Portal',
    title: location.pathname.includes('/complaints/') ? 'Complaint Details' : 'CivicFix'
  };

  return (
    <header
      style={{
        height: '70px',
        position: 'sticky',
        top: 0,
        zIndex: 800,
        backgroundColor: '#141419',
        borderBottom: '1px solid #23232D',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 1.75rem'
      }}
    >
      {/* Left: Mobile Toggle + Breadcrumb & Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          onClick={onToggleMobile}
          className="hide-desktop"
          style={{
            background: 'none',
            border: 'none',
            padding: '6px',
            color: '#E4E4EB',
            cursor: 'pointer'
          }}
          title="Toggle Navigation Menu"
        >
          <Menu size={20} />
        </button>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '0.72rem', color: '#8E8E9A', fontWeight: 500 }}>
            {t(routeData.breadcrumb)}
          </span>
          <h1
            style={{
              margin: 0,
              fontSize: '1.25rem',
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '-0.02em'
            }}
          >
            {t(routeData.title)}
          </h1>
        </div>
      </div>

      {/* Right Side: Action Button + Search + Bell + Avatar (Screenshot layout) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        <LanguageSelector className="hide-mobile" />
        {/* Primary Action Button (Matches [Export Report] pill button from screenshot) */}
        {user?.role === 'citizen' ? (
          <Link
            to="/report"
            className="hide-mobile"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '0.5rem 1.15rem',
              backgroundColor: '#ECA1A6',
              color: '#141419',
              borderRadius: '999px',
              fontWeight: 600,
              fontSize: '0.825rem',
              textDecoration: 'none',
              transition: 'opacity 0.15s ease'
            }}
          >
            <PlusCircle size={15} strokeWidth={2.4} />
            <span>{t('Report Issue')}</span>
          </Link>
        ) : (
          <button
            onClick={() => exportComplaintsToCSV(complaints)}
            className="hide-mobile"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '0.5rem 1.15rem',
              backgroundColor: '#ECA1A6',
              color: '#141419',
              border: 'none',
              borderRadius: '999px',
              fontWeight: 600,
              fontSize: '0.825rem',
              cursor: 'pointer',
              transition: 'opacity 0.15s ease'
            }}
            title={t('Download CSV report')}
          >
            <Download size={15} strokeWidth={2.4} />
            <span>{t('Export Report')}</span>
          </button>
        )}

        {/* Search trigger */}
        <button
          onClick={onOpenSearch}
          style={{
            background: 'none',
            border: 'none',
            padding: '8px',
            color: '#8E8E9A',
            cursor: 'pointer',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'color 0.15s ease'
          }}
          title={t('Search complaints (Ctrl+K)')}
        >
          <Search size={19} />
        </button>

        {/* Notification Bell Dropdown */}
        <div ref={notifRef} style={{ position: 'relative' }}>
          <button
            onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
            style={{
              background: 'none',
              border: 'none',
              padding: '8px',
              color: '#8E8E9A',
              cursor: 'pointer',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}
            title={t('Notifications')}
          >
            <Bell size={19} />
            {unreadCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '5px',
                  right: '5px',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#ECA1A6'
                }}
              />
            )}
          </button>

          {notifDropdownOpen && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 8px)',
                right: 0,
                width: '320px',
                backgroundColor: '#1E1E26',
                border: '1px solid #2E2E3A',
                borderRadius: '14px',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6)',
                padding: '0.75rem',
                zIndex: 900
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: '0.5rem',
                  marginBottom: '0.5rem',
                  borderBottom: '1px solid #2E2E3A'
                }}
              >
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#E4E4EB' }}>
                  {t('Notifications')} ({unreadCount} {t('unread')})
                </span>
                <Link
                  to="/notifications"
                  onClick={() => setNotifDropdownOpen(false)}
                  style={{ fontSize: '0.75rem', color: '#ECA1A6', textDecoration: 'none' }}
                >
                  {t('View all')}
                </Link>
              </div>

              <div
                style={{
                  maxHeight: '260px',
                  overflowY: 'auto',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem'
                }}
              >
                {notifications.length === 0 ? (
                  <div style={{ padding: '1.25rem', textAlign: 'center', fontSize: '0.8rem', color: '#8E8E9A' }}>
                    {t('No notifications yet')}
                  </div>
                ) : (
                  notifications.slice(0, 4).map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        markAsRead(n.id);
                        if (n.complaintId) {
                          if (user?.role === 'admin') navigate(`/admin/complaints/${n.complaintId}`);
                          else navigate(`/complaints/${n.complaintId}`);
                        }
                        setNotifDropdownOpen(false);
                      }}
                      style={{
                        padding: '0.55rem 0.7rem',
                        borderRadius: '8px',
                        backgroundColor: n.read ? '#16161D' : 'rgba(236, 161, 166, 0.08)',
                        cursor: 'pointer',
                        borderLeft: `3px solid ${n.read ? 'transparent' : '#ECA1A6'}`
                      }}
                    >
                      <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#E4E4EB' }}>
                        {n.title}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#8E8E9A', lineHeight: 1.3, marginTop: '2px' }}>
                        {n.message}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar (Matches pink circle avatar from screenshot) */}
        <div ref={profileRef} style={{ position: 'relative' }}>
          <button
            onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: '#ECA1A6',
              color: '#141419',
              border: 'none',
              fontWeight: 700,
              fontSize: '0.9rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
            title={user?.name || t('User Profile')}
          >
            {user?.avatarInitial || user?.name?.[0] || 'U'}
          </button>

          {profileDropdownOpen && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 8px)',
                right: 0,
                width: '200px',
                backgroundColor: '#1E1E26',
                border: '1px solid #2E2E3A',
                borderRadius: '12px',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6)',
                padding: '0.5rem',
                zIndex: 900
              }}
            >
              <div style={{ padding: '0.5rem', borderBottom: '1px solid #2E2E3A', marginBottom: '0.35rem' }}>
                <div style={{ fontSize: '0.825rem', fontWeight: 600, color: '#FFFFFF' }}>{user?.name}</div>
                <div style={{ fontSize: '0.7rem', color: '#8E8E9A' }}>{user?.email}</div>
              </div>
              <Link
                to="/profile"
                onClick={() => setProfileDropdownOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '0.5rem',
                  fontSize: '0.8rem',
                  color: '#E4E4EB',
                  textDecoration: 'none',
                  borderRadius: '6px'
                }}
              >
                <User size={14} /> {t('Profile & Settings')}
              </Link>
              <button
                onClick={() => {
                  logout();
                  setProfileDropdownOpen(false);
                  navigate('/login');
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '0.5rem',
                  fontSize: '0.8rem',
                  color: '#ECA1A6',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  borderRadius: '6px',
                  textAlign: 'left'
                }}
              >
                <LogOut size={14} /> {t('Log Out')}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
