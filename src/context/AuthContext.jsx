import React, { createContext, useContext, useState, useCallback } from 'react';
import { STORAGE_KEYS, DEMO_USERS } from '../constants/appConstants';
import { getStoredData, setStoredData, removeStoredData } from '../utils/storage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = getStoredData(STORAGE_KEYS.CURRENT_USER, DEMO_USERS[0]);
    if (storedUser && !['citizen', 'admin'].includes(storedUser.role)) {
      removeStoredData(STORAGE_KEYS.CURRENT_USER);
      return null;
    }
    return storedUser;
  });

  const loginAsDemoUser = useCallback((identifier) => {
    // Match by role string ("citizen", "admin") or user id ("USR-101", etc.)
    const found = DEMO_USERS.find(u => u.role === identifier || u.id === identifier);
    if (found) {
      setStoredData(STORAGE_KEYS.CURRENT_USER, found);
      setUser(found);
      return found;
    }
    return null;
  }, []);

  const loginWithCredentials = useCallback((email, _password) => {
    const normalizedEmail = email.trim().toLowerCase();

    // Check against demo accounts
    const found = DEMO_USERS.find(u => u.email.toLowerCase() === normalizedEmail);
    if (found) {
      setStoredData(STORAGE_KEYS.CURRENT_USER, found);
      setUser(found);
      return { success: true, user: found };
    }

    const registeredUsers = getStoredData(STORAGE_KEYS.REGISTERED_USERS, []);
    const registeredUser = registeredUsers.find(u => u.email.toLowerCase() === normalizedEmail);
    if (registeredUser) {
      if (!['citizen', 'admin'].includes(registeredUser.role)) {
        return { success: false, error: 'This account role is no longer supported.' };
      }
      setStoredData(STORAGE_KEYS.CURRENT_USER, registeredUser);
      setUser(registeredUser);
      return { success: true, user: registeredUser };
    }

    // Allow custom login in demo mode
    if (normalizedEmail && normalizedEmail.includes('@')) {
      const customUser = {
        id: `USR-${Math.floor(1000 + Math.random() * 9000)}`,
        name: normalizedEmail.split('@')[0].replace('.', ' '),
        email: normalizedEmail,
        role: 'citizen',
        department: null,
        avatarInitial: normalizedEmail.charAt(0).toUpperCase(),
        phone: '+1 (555) 000-0000',
        joinedDate: new Date().toISOString()
      };
      setStoredData(STORAGE_KEYS.CURRENT_USER, customUser);
      setUser(customUser);
      return { success: true, user: customUser };
    }

    return { success: false, error: 'Please enter a valid email address.' };
  }, []);

  const registerCitizen = useCallback(({ name, email, phone }) => {
    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();
    const registeredUsers = getStoredData(STORAGE_KEYS.REGISTERED_USERS, []);
    const emailExists = [...DEMO_USERS, ...registeredUsers].some(
      existingUser => existingUser.email.toLowerCase() === normalizedEmail
    );

    if (!normalizedName || !normalizedEmail) {
      return { success: false, error: 'Enter your name and email address.' };
    }

    if (emailExists) {
      return { success: false, error: 'An account with this email already exists.' };
    }

    const newUser = {
      id: `USR-${Date.now()}`,
      name: normalizedName,
      email: normalizedEmail,
      role: 'citizen',
      department: null,
      avatarInitial: normalizedName.charAt(0).toUpperCase(),
      phone: phone.trim(),
      joinedDate: new Date().toISOString()
    };

    if (!setStoredData(STORAGE_KEYS.REGISTERED_USERS, [...registeredUsers, newUser])) {
      return { success: false, error: 'Could not save your account in this browser.' };
    }

    setStoredData(STORAGE_KEYS.CURRENT_USER, newUser);
    setUser(newUser);
    return { success: true, user: newUser };
  }, []);

  const logout = useCallback(() => {
    removeStoredData(STORAGE_KEYS.CURRENT_USER);
    setUser(null);
  }, []);

  const updateProfile = useCallback((updates) => {
    setUser(prev => {
      if (!prev) return null;
      const updated = { ...prev, ...updates };
      setStoredData(STORAGE_KEYS.CURRENT_USER, updated);
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      loginAsDemoUser,
      loginWithCredentials,
      registerCitizen,
      logout,
      updateProfile,
      demoUsers: DEMO_USERS
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
