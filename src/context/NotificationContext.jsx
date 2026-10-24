import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { STORAGE_KEYS } from '../constants/appConstants';
import { getStoredData, setStoredData } from '../utils/storage';
import { useAuth } from './AuthContext';

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
  const { user } = useAuth();
  const [allNotifications, setAllNotifications] = useState(() => getStoredData(STORAGE_KEYS.NOTIFICATIONS, []));

  // Notifications relevant to current user
  const userNotifications = useMemo(() => {
    if (!user) return [];
    // Admins can review all notifications.
    if (user.role === 'admin') {
      return allNotifications;
    }
    return allNotifications.filter(n => n.recipientId === user.id);
  }, [allNotifications, user]);

  const unreadCount = useMemo(() => {
    return userNotifications.filter(n => !n.read).length;
  }, [userNotifications]);

  const addNotification = useCallback(({
    recipientId,
    complaintId = null,
    type = 'status_update',
    title,
    message
  }) => {
    const newNotif = {
      id: `NTF-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      recipientId,
      complaintId,
      type,
      title,
      message,
      createdAt: new Date().toISOString(),
      read: false
    };

    setAllNotifications(prev => {
      const updated = [newNotif, ...prev];
      setStoredData(STORAGE_KEYS.NOTIFICATIONS, updated);
      return updated;
    });

    return newNotif;
  }, []);

  const markAsRead = useCallback((notificationId) => {
    setAllNotifications(prev => {
      const updated = prev.map(n => n.id === notificationId ? { ...n, read: true } : n);
      setStoredData(STORAGE_KEYS.NOTIFICATIONS, updated);
      return updated;
    });
  }, []);

  const markAllAsRead = useCallback(() => {
    if (!user) return;
    setAllNotifications(prev => {
      const updated = prev.map(n => {
        if (user.role === 'admin' || n.recipientId === user.id) {
          return { ...n, read: true };
        }
        return n;
      });
      setStoredData(STORAGE_KEYS.NOTIFICATIONS, updated);
      return updated;
    });
  }, [user]);

  return (
    <NotificationContext.Provider value={{
      notifications: userNotifications,
      allNotifications,
      unreadCount,
      addNotification,
      markAsRead,
      markAllAsRead
    }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
