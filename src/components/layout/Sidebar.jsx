import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusCircle,
  FileText,
  Bell,
  Settings,
  User,
  LogOut,
  Landmark,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useComplaints } from '../../context/ComplaintContext';
import { useNotifications } from '../../context/NotificationContext';
import { useLanguage } from '../../context/LanguageContext';
import LanguageSelector from '../common/LanguageSelector';

const Sidebar = ({ isMobileOpen, closeMobileMenu }) => {
  const { user, logout, loginAsDemoUser } = useAuth();
  const { complaints } = useComplaints();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleRoleSwitch = (role) => {
    loginAsDemoUser(role);
    closeMobileMenu?.();
    if (role === 'citizen') navigate('/dashboard');
    else if (role === 'admin') navigate('/admin/dashboard');
  };

  const getNavLinks = () => {
    if (!user) {
      return [
        { to: '/', label: 'Home', icon: Landmark },
        { to: '/login', label: 'Sign In', icon: User }
      ];
    }

    if (user.role === 'admin') {
      return [
        { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { to: '/admin/complaints', label: 'Complaints', icon: FileText, badge: complaints.length },
        { to: '/notifications', label: 'Notifications', icon: Bell, badge: unreadCount },
        { to: '/admin/settings', label: 'Settings', icon: Settings }
      ];
    }

    // Default: Citizen
    return [
      { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/report', label: 'Report Issue', icon: PlusCircle },
      { to: '/complaints', label: 'My Complaints', icon: FileText },
      { to: '/notifications', label: 'Notifications', icon: Bell, badge: unreadCount },
      { to: '/profile', label: 'Profile', icon: User }
    ];
  };

  const links = getNavLinks();

  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div
          onClick={closeMobileMenu}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 900,
            backgroundColor: 'rgba(10, 10, 14, 0.75)',
            backdropFilter: 'blur(4px)'
          }}
        />
      )}

      <aside
        className={`app-sidebar ${isMobileOpen ? 'mobile-open' : ''}`}
        style={{
          width: '240px',
          height: '100vh',
          position: 'sticky',
          top: 0,
          left: 0,
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#101015',
          borderRight: '1px solid #23232D',
          zIndex: 950,
          flexShrink: 0
        }}
      >
        {/* Brand Header */}
        <div
          style={{
            padding: '1.5rem 1.25rem 1.25rem 1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <Link
            to={user?.role === 'admin' ? '/admin/dashboard' : '/dashboard'}
            onClick={closeMobileMenu}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              textDecoration: 'none'
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                backgroundColor: '#ECA1A6',
                color: '#101015',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Landmark size={18} strokeWidth={2.4} />
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline' }}>
              <span style={{ fontSize: '1.15rem', fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                Civic
              </span>
              <span style={{ fontSize: '1.15rem', fontWeight: 400, color: '#8E8E9A' }}>
                Pulse
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '0.75rem 0.85rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.35rem'
          }}
        >
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={closeMobileMenu}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.65rem 1.15rem',
                  borderRadius: '999px',
                  textDecoration: 'none',
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 600 : 500,
                  transition: 'all 0.15s ease',
                  backgroundColor: isActive ? '#ECA1A6' : 'transparent',
                  color: isActive ? '#101015' : '#8E8E9A'
                })}
              >
                {({ isActive }) => (
                  <>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <Icon
                        size={18}
                        color={isActive ? '#101015' : '#8E8E9A'}
                        strokeWidth={isActive ? 2.4 : 1.9}
                      />
                      <span style={{ color: isActive ? '#101015' : '#8E8E9A' }}>
                        {t(link.label)}
                      </span>
                    </div>
                    {link.badge !== undefined && link.badge > 0 && (
                      <span
                        style={{
                          fontSize: '0.6875rem',
                          fontWeight: 700,
                          padding: '2px 7px',
                          borderRadius: '999px',
                          backgroundColor: isActive ? '#101015' : '#2A2A36',
                          color: isActive ? '#ECA1A6' : '#ECA1A6'
                        }}
                      >
                        {link.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Bottom Section: Active Profile & Quick Role Switchers */}
        <div
          style={{
            padding: '1rem',
            borderTop: '1px solid #1E1E26',
            backgroundColor: '#0D0D12'
          }}
        >
          {/* User Profile Card */}
          {user && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.5rem',
                borderRadius: '10px',
                marginBottom: '0.75rem'
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(236, 161, 166, 0.18)',
                  color: '#ECA1A6',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '0.85rem'
                }}
              >
                {user.avatarInitial || user.name?.[0] || 'U'}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}
                >
                  {user.name}
                </div>
                <div style={{ fontSize: '0.6875rem', color: '#8E8E9A', textTransform: 'capitalize' }}>
                  {t(user.role === 'admin' ? 'Admin' : 'Citizen')}
                </div>
              </div>
              <button
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#8E8E9A',
                  cursor: 'pointer',
                  padding: '4px',
                  borderRadius: '6px'
                }}
                title={t('Log out')}
              >
                <LogOut size={15} />
              </button>
            </div>
          )}

          {/* Quick Demo Switcher Tabs */}
          <div style={{ fontSize: '0.6875rem', color: '#656573', textTransform: 'uppercase', marginBottom: '6px', fontWeight: 600 }}>
            {t('Quick Demo Persona')}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '4px' }}>
            <button
              onClick={() => handleRoleSwitch('citizen')}
              style={{
                padding: '4px 0',
                fontSize: '0.6875rem',
                fontWeight: 600,
                borderRadius: '6px',
                border: '1px solid',
                borderColor: user?.role === 'citizen' ? '#ECA1A6' : '#262633',
                backgroundColor: user?.role === 'citizen' ? 'rgba(236, 161, 166, 0.15)' : '#16161D',
                color: user?.role === 'citizen' ? '#ECA1A6' : '#8E8E9A',
                cursor: 'pointer'
              }}
            >
              {t('Citizen')}
            </button>
            <button
              onClick={() => handleRoleSwitch('admin')}
              style={{
                padding: '4px 0',
                fontSize: '0.6875rem',
                fontWeight: 600,
                borderRadius: '6px',
                border: '1px solid',
                borderColor: user?.role === 'admin' ? '#ECA1A6' : '#262633',
                backgroundColor: user?.role === 'admin' ? 'rgba(236, 161, 166, 0.15)' : '#16161D',
                color: user?.role === 'admin' ? '#ECA1A6' : '#8E8E9A',
                cursor: 'pointer'
              }}
            >
              {t('Admin')}
            </button>
          </div>
          <LanguageSelector style={{ width: '100%', marginTop: '0.75rem', borderRadius: '8px' }} />
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
