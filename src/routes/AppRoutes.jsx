import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

// Public Pages
import LandingPage from '../pages/public/LandingPage';
import Login from '../pages/public/Login';
import Register from '../pages/public/Register';
import Contact from '../pages/public/Contact';
import NotFound from '../pages/public/NotFound';
import AccessDenied from '../pages/public/AccessDenied';
import CityMap from '../pages/public/CityMap';
import PublicBoard from '../pages/public/PublicBoard';
import NotificationCenter from '../pages/public/NotificationCenter';
import ReactRoadmap from '../pages/public/ReactRoadmap';

// Citizen Pages
import CitizenDashboard from '../pages/citizen/CitizenDashboard';
import ReportIssue from '../pages/citizen/ReportIssue';
import MyComplaints from '../pages/citizen/MyComplaints';
import ComplaintDetail from '../pages/citizen/ComplaintDetail';
import Profile from '../pages/citizen/Profile';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminComplaints from '../pages/admin/AdminComplaints';
import AdminComplaintDetail from '../pages/admin/AdminComplaintDetail';
import AdminSettings from '../pages/admin/AdminSettings';

const AppRoutes = () => {
  return (
    <Routes>
      {/* 1. Public & Core Cross-Role Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/map" element={<CityMap />} />
      <Route path="/city-map" element={<Navigate to="/map" replace />} />
      <Route path="/public-board" element={<PublicBoard />} />
      <Route path="/notifications" element={<NotificationCenter />} />
      <Route path="/roadmap" element={<ReactRoadmap />} />
      <Route path="/unauthorized" element={<AccessDenied />} />

      {/* 2. Citizen Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={['citizen']}>
            <CitizenDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/report"
        element={
          <ProtectedRoute allowedRoles={['citizen']}>
            <ReportIssue />
          </ProtectedRoute>
        }
      />
      <Route
        path="/complaints"
        element={
          <ProtectedRoute allowedRoles={['citizen']}>
            <MyComplaints />
          </ProtectedRoute>
        }
      />
      {/* Compatibility redirect for legacy /my-complaints URL */}
      <Route path="/my-complaints" element={<Navigate to="/complaints" replace />} />

      <Route
        path="/complaints/:id"
        element={
          <ProtectedRoute allowedRoles={['citizen', 'admin']}>
            <ComplaintDetail />
          </ProtectedRoute>
        }
      />
      {/* Compatibility redirect for legacy /complaint/:id URL */}
      <Route path="/complaint/:id" element={<Navigate to="/complaints/:id" replace />} />

      <Route
        path="/profile"
        element={
          <ProtectedRoute allowedRoles={['citizen', 'admin']}>
            <Profile />
          </ProtectedRoute>
        }
      />

      {/* 3. Municipal Administrator Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/complaints"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminComplaints />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/complaints/:id"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminComplaintDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminSettings />
          </ProtectedRoute>
        }
      />

      {/* 4. 404 Catch-All */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
