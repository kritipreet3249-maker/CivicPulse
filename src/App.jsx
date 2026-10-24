import React, { useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { ComplaintProvider } from './context/ComplaintContext';
import { LanguageProvider } from './context/LanguageContext';
import AppLayout from './components/layout/AppLayout';
import AppRoutes from './routes/AppRoutes';
import { initializeSeedData } from './data/seedData';

function App() {
  useEffect(() => {
    // Seed initial demo records only if missing from localStorage
    initializeSeedData();
  }, []);

  return (
    <AuthProvider>
      <LanguageProvider>
        <NotificationProvider>
          <ComplaintProvider>
            <AppLayout>
              <AppRoutes />
            </AppLayout>
          </ComplaintProvider>
        </NotificationProvider>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;
