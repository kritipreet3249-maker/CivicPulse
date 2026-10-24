import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bell,
  CheckCheck,
  Trash2,
  Filter,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowRight,
  MessageSquare
} from 'lucide-react';
import { useNotifications } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';
import { formatRelativeTime } from '../../utils/dateUtils';

const NotificationCenter = () => {
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearNotifications } = useNotifications();
  const { user } = useAuth();
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'Unread') return !n.read;
    if (filter === 'Status Updates') return n.type === 'status_update' || n.type === 'in_progress';
    if (filter === 'Resolved') return n.type === 'resolved';
    return true;
  });

  const getIconForType = (type) => {
    switch (type) {
      case 'resolved':
        return <CheckCircle size={18} color="#87B89A" />;
      case 'in_progress':
      case 'status_update':
        return <Clock size={18} color="#91A8C9" />;
      case 'overdue':
      case 'urgent':
        return <AlertTriangle size={18} color="#ECA1A6" />;
      default:
        return <Bell size={18} color="#D8B77A" />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '860px', margin: '0 auto' }}>
      {/* Top Banner */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#FFFFFF', margin: 0, letterSpacing: '-0.02em' }}>
            Notification Hub & Audit Alerts
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: '#8E8E9A' }}>
            Real-time grievance workflow status changes, municipal dispatches, and SLA warnings.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="btn btn-secondary btn-sm"
              style={{ gap: '5px' }}
            >
              <CheckCheck size={14} color="#87B89A" />
              <span>Mark all read</span>
            </button>
          )}

          {notifications.length > 0 && (
            <button
              onClick={clearNotifications}
              className="btn btn-ghost btn-sm"
              style={{ color: '#8E8E9A' }}
              title="Clear all alerts"
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '6px', borderBottom: '1px solid #262633', paddingBottom: '0.5rem', overflowX: 'auto' }}>
        {['All', 'Unread', 'Status Updates', 'Resolved'].map((tab) => {
          const isActive = filter === tab;
          return (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: isActive ? 'rgba(236, 161, 166, 0.15)' : 'transparent',
                color: isActive ? '#ECA1A6' : '#8E8E9A',
                fontWeight: isActive ? 600 : 500,
                fontSize: '0.8125rem',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              {tab}
              {tab === 'Unread' && unreadCount > 0 && (
                <span style={{
                  marginLeft: '6px',
                  backgroundColor: '#ECA1A6',
                  color: '#101015',
                  padding: '1px 6px',
                  borderRadius: '999px',
                  fontSize: '0.6875rem',
                  fontWeight: 700
                }}>
                  {unreadCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Notifications Feed */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {filteredNotifications.length === 0 ? (
          <div className="card" style={{ padding: '3rem 1rem', textAlign: 'center', backgroundColor: '#1E1E26', borderRadius: '16px' }}>
            <Bell size={32} color="#454555" style={{ margin: '0 auto 0.75rem auto', display: 'block' }} />
            <p style={{ fontSize: '0.95rem', color: '#8E8E9A', margin: 0 }}>
              No notifications matching your filter.
            </p>
          </div>
        ) : (
          filteredNotifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => {
                if (!notif.read) markAsRead(notif.id);
                if (notif.complaintId) {
                  if (user?.role === 'admin') navigate(`/admin/complaints/${notif.complaintId}`);
                  else navigate(`/complaints/${notif.complaintId}`);
                }
              }}
              className="card"
              style={{
                padding: '1rem 1.25rem',
                backgroundColor: notif.read ? '#1A1A22' : '#22222D',
                border: '1px solid',
                borderColor: notif.read ? '#2A2A36' : 'rgba(236, 161, 166, 0.3)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', minWidth: 0 }}>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  backgroundColor: '#16161D',
                  border: '1px solid #282834',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {getIconForType(notif.type)}
                </div>

                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#FFFFFF' }}>
                      {notif.title}
                    </span>
                    {!notif.read && (
                      <span style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        backgroundColor: '#ECA1A6'
                      }} />
                    )}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: '#8E8E9A', lineHeight: 1.4 }}>
                    {notif.message}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
                <span style={{ fontSize: '0.72rem', color: '#656573' }}>
                  {formatRelativeTime(notif.createdAt)}
                </span>
                <ArrowRight size={14} color="#8E8E9A" />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationCenter;
