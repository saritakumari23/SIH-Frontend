import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Layout from './components/Layout/Layout';
import HomePage from './components/Home/HomePage';
import LoginPage from './components/Auth/LoginPage';
import RegisterPage from './components/Auth/RegisterPage';
import ForgotPasswordPage from './components/Auth/ForgotPasswordPage';
import AlumniDashboard from './components/Dashboard/AlumniDashboard';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import ProfilePage from './components/Profile/ProfilePage';
import AlumniDirectory from './components/Directory/AlumniDirectory';
import EventsPage from './components/Events/EventsPage';
import MentorshipPage from './components/Mentorship/MentorshipPage';
import JobsPage from './components/Jobs/JobsPage';
import FundraisingPage from './components/Fundraising/FundraisingPage';
import MessagesPage from './components/Messages/MessagesPage';
import AdminAlumniManagement from './components/Admin/AdminAlumniManagement';
import AdminEventManagement from './components/Admin/AdminEventManagement';
import AdminCommunication from './components/Admin/AdminCommunication';
import AdminReports from './components/Admin/AdminReports';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

const ProtectedRoute: React.FC<{ children: React.ReactNode; requiredRole?: string }> = ({ 
  children, 
  requiredRole 
}) => {
  const { isAuthenticated, user, loading } = useAuth();
  
  if (loading) {
    return <div>Loading...</div>;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/dashboard" />;
  }
  
  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route 
        path="/login" 
        element={isAuthenticated ? <Navigate to="/dashboard" /> : <LoginPage />} 
      />
      <Route 
        path="/register" 
        element={isAuthenticated ? <Navigate to="/dashboard" /> : <RegisterPage />} 
      />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      
      {/* Protected Routes */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Layout>
            {user?.role === 'admin' ? <AdminDashboard /> : <AlumniDashboard />}
          </Layout>
        </ProtectedRoute>
      } />
      
      <Route path="/profile" element={
        <ProtectedRoute>
          <Layout>
            <ProfilePage />
          </Layout>
        </ProtectedRoute>
      } />
      
      <Route path="/directory" element={
        <ProtectedRoute>
          <Layout>
            <AlumniDirectory />
          </Layout>
        </ProtectedRoute>
      } />
      
      <Route path="/events" element={
        <ProtectedRoute>
          <Layout>
            <EventsPage />
          </Layout>
        </ProtectedRoute>
      } />
      
      <Route path="/mentorship" element={
        <ProtectedRoute>
          <Layout>
            <MentorshipPage />
          </Layout>
        </ProtectedRoute>
      } />
      
      <Route path="/jobs" element={
        <ProtectedRoute>
          <Layout>
            <JobsPage />
          </Layout>
        </ProtectedRoute>
      } />
      
      <Route path="/fundraising" element={
        <ProtectedRoute>
          <Layout>
            <FundraisingPage />
          </Layout>
        </ProtectedRoute>
      } />
      
      <Route path="/messages" element={
        <ProtectedRoute>
          <Layout>
            <MessagesPage />
          </Layout>
        </ProtectedRoute>
      } />
      
      {/* Admin Only Routes */}
      <Route path="/admin/alumni" element={
        <ProtectedRoute requiredRole="admin">
          <Layout>
            <AdminAlumniManagement />
          </Layout>
        </ProtectedRoute>
      } />
      
      <Route path="/admin/events" element={
        <ProtectedRoute requiredRole="admin">
          <Layout>
            <AdminEventManagement />
          </Layout>
        </ProtectedRoute>
      } />
      
      <Route path="/admin/communication" element={
        <ProtectedRoute requiredRole="admin">
          <Layout>
            <AdminCommunication />
          </Layout>
        </ProtectedRoute>
      } />
      
      <Route path="/admin/reports" element={
        <ProtectedRoute requiredRole="admin">
          <Layout>
            <AdminReports />
          </Layout>
        </ProtectedRoute>
      } />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <AppRoutes />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;

