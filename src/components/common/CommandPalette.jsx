import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, LayoutDashboard, Map, Users, PlusCircle, FileText, Bell, ArrowRight } from 'lucide-react';
import { useComplaints } from '../../context/ComplaintContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

const CommandPalette = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { complaints } = useComplaints();
  const { user } = useAuth();
  const { t } = useLanguage();

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Static navigation actions
  const navActions = [
    {
      id: 'nav-dash',
      type: 'nav',
      title: 'Go to Dashboard',
      subtitle: 'Primary overview and metrics',
      icon: LayoutDashboard,
      run: () => {
        if (user?.role === 'admin') navigate('/admin/dashboard');
        else navigate('/dashboard');
      }
    },
    {
      id: 'nav-map',
      type: 'nav',
      title: 'Open City Issue Map & Heatmap',
      subtitle: 'Schematic map with geo-located complaint pins',
      icon: Map,
      run: () => navigate('/map')
    },
    {
      id: 'nav-public',
      type: 'nav',
      title: 'Open Public Issue Board',
      subtitle: 'Community-wide transparent grievances with upvoting',
      icon: Users,
      run: () => navigate('/public-board')
    },
    {
      id: 'nav-report',
      type: 'nav',
      title: 'Report New Civic Grievance',
      subtitle: 'Citizen complaint submission workflow',
      icon: PlusCircle,
      run: () => navigate('/report')
    },
    {
      id: 'nav-notif',
      type: 'nav',
      title: 'Open Notification Center',
      subtitle: 'System alerts and status updates',
      icon: Bell,
      run: () => navigate('/notifications')
    }
  ];

  // Complaint search results
  const q = query.trim().toLowerCase();
  const matchingComplaints = q
    ? complaints
        .filter(c =>
          c.id.toLowerCase().includes(q) ||
          c.title.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          t(c.category).toLowerCase().includes(q) ||
          c.status.toLowerCase().includes(q) ||
          t(c.status).toLowerCase().includes(q) ||
          (c.location?.area && c.location.area.toLowerCase().includes(q))
        )
        .slice(0, 5)
        .map(c => ({
          id: c.id,
          type: 'complaint',
          title: `${c.id}: ${c.title}`,
          subtitle: `${t(c.status)} • ${t(c.category)} • ${c.location?.area || 'Metro City'}`,
          icon: FileText,
          run: () => {
            if (user?.role === 'admin') navigate(`/admin/complaints/${c.id}`);
            else navigate(`/complaints/${c.id}`);
          }
        }))
    : [];

  const filteredNavActions = q
    ? navActions.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        t(a.title).toLowerCase().includes(q) ||
        t(a.subtitle).toLowerCase().includes(q)
      )
    : navActions;

  const allItems = [
    ...matchingComplaints,
    ...filteredNavActions.map(action => ({
      ...action,
      title: t(action.title),
      subtitle: t(action.subtitle)
    }))
  ];

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % (allItems.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + allItems.length) % (allItems.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (allItems[selectedIndex]) {
          allItems[selectedIndex].run();
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, allItems, onClose]);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1050,
        backgroundColor: 'rgba(10, 10, 14, 0.75)',
        backdropFilter: 'blur(5px)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '5rem 1rem 2rem 1rem'
      }}
      onClick={onClose}
    >
      <div
        className="card"
        style={{
          width: '100%',
          maxWidth: '620px',
          backgroundColor: '#1E1E26',
          border: '1px solid #2E2E3A',
          borderRadius: '16px',
          boxShadow: '0 24px 48px rgba(0, 0, 0, 0.6)',
          overflow: 'hidden',
          padding: 0
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '1rem 1.25rem',
          borderBottom: '1px solid #2E2E3A',
          backgroundColor: '#16161D'
        }}>
          <Search size={20} color="#ECA1A6" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder={t('Type a complaint ID, sector name, action, or route...')}
            style={{
              flex: 1,
              backgroundColor: 'transparent',
              border: 'none',
              outline: 'none',
              fontSize: '0.95rem',
              color: '#FFFFFF'
            }}
          />
          <button
            onClick={onClose}
            className="btn btn-ghost"
            style={{ padding: '4px', color: '#8E8E9A' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Results List */}
        <div style={{ maxHeight: '380px', overflowY: 'auto', padding: '0.5rem' }}>
          {allItems.length === 0 ? (
            <div style={{ padding: '2.5rem 1rem', textAlign: 'center', color: '#8E8E9A' }}>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>
                {t('No matching complaints or actions found for')} "{query}".
              </p>
            </div>
          ) : (
            allItems.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              const IconComp = item.icon;
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    item.run();
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.75rem 1rem',
                    borderRadius: '10px',
                    backgroundColor: isSelected ? '#282834' : 'transparent',
                    cursor: 'pointer',
                    transition: 'background-color 0.1s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', minWidth: 0 }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      backgroundColor: isSelected ? '#ECA1A6' : '#262633',
                      color: isSelected ? '#141419' : '#C8C8D4',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <IconComp size={16} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        color: isSelected ? '#FFFFFF' : '#E4E4EB',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>
                        {item.title}
                      </div>
                      <div style={{
                        fontSize: '0.75rem',
                        color: '#8E8E9A',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  {isSelected && (
                    <ArrowRight size={14} color="#ECA1A6" style={{ flexShrink: 0 }} />
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer shortcuts hint */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.6rem 1.25rem',
          backgroundColor: '#121216',
          borderTop: '1px solid #2E2E3A',
          fontSize: '0.72rem',
          color: '#8E8E9A'
        }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <span><kbd style={{ backgroundColor: '#262633', padding: '1px 4px', borderRadius: '3px' }}>↑↓</kbd> {t('to navigate')}</span>
            <span><kbd style={{ backgroundColor: '#262633', padding: '1px 4px', borderRadius: '3px' }}>↵</kbd> {t('to select')}</span>
            <span><kbd style={{ backgroundColor: '#262633', padding: '1px 4px', borderRadius: '3px' }}>esc</kbd> {t('to exit')}</span>
          </div>
          <span>{t('CivicPulse Quick Command')}</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
