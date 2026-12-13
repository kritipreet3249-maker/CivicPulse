import React, { createContext, useContext, useState, useCallback } from 'react';
import { STORAGE_KEYS, DEMO_USERS } from '../constants/appConstants';
import { getStoredData, setStoredData, removeStoredData } from '../utils/storage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    let storedUser = getStoredData(STORAGE_KEYS.CURRENT_USER);
    if (!getStoredData(STORAGE_KEYS.AUTH_MIGRATION)) {
      const wasAutomaticallySignedIn = storedUser?.id === DEMO_USERS[0].id
        && storedUser?.role === 'citizen';
      const migrationComplete = !wasAutomaticallySignedIn
        || removeStoredData(STORAGE_KEYS.CURRENT_USER);
      if (wasAutomaticallySignedIn) {
        storedUser = null;
      }
      if (migrationComplete) {
        setStoredData(STORAGE_KEYS.AUTH_MIGRATION, true);
      }
    }

    if (storedUser && !['citizen', 'admin'].includes(storedUser.role)) {
      removeStoredData(STORAGE_KEYS.CURRENT_USER);
      return null;
    }
    return storedUser;
  });

  const loginWithCredentials = useCallback((email, _password, requestedRole = 'citizen') => {
    if (user) {
      return { success: false, error: 'Log out of your current account before signing in to another account.' };
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (!['citizen', 'admin'].includes(requestedRole)) {
      return { success: false, error: 'Please select a valid account type.' };
    }

    // Check against demo accounts
    const found = DEMO_USERS.find(u => u.email.toLowerCase() === normalizedEmail);
    if (found) {
      if (found.role !== requestedRole) {
        return { success: false, error: `This email belongs to a ${found.role} account. Select the matching account type.` };
      }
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
      if (registeredUser.role !== requestedRole) {
        return { success: false, error: `This email belongs to a ${registeredUser.role} account. Select the matching account type.` };
      }
      setStoredData(STORAGE_KEYS.CURRENT_USER, registeredUser);
      setUser(registeredUser);
      return { success: true, user: registeredUser };
    }

    return { success: false, error: 'No account was found for this email. Create an account first.' };
  }, [user]);

  const registerUser = useCallback(({ name, email, phone, role = 'citizen' }) => {
    if (user) {
      return { success: false, error: 'Log out of your current account before creating another account.' };
    }

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();
    const registeredUsers = getStoredData(STORAGE_KEYS.REGISTERED_USERS, []);
    const emailExists = [...DEMO_USERS, ...registeredUsers].some(
      existingUser => existingUser.email.toLowerCase() === normalizedEmail
    );

    if (!normalizedName || !normalizedEmail) {
      return { success: false, error: 'Enter your name and email address.' };
    }

    if (!['citizen', 'admin'].includes(role)) {
      return { success: false, error: 'Please select a valid account type.' };
    }

    if (emailExists) {
      return { success: false, error: 'An account with this email already exists.' };
    }

    const newUser = {
      id: `USR-${Date.now()}`,
      name: normalizedName,
      email: normalizedEmail,
      role,
      department: role === 'admin' ? 'City Governance' : null,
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
  }, [user]);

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
      loginWithCredentials,
      registerUser,
      logout,
      updateProfile,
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
