import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';

// Auth pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Unauthorized from './pages/Unauthorized';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminStudents from './pages/admin/Students';
import AdminCompanies from './pages/admin/Companies';
import AdminInternships from './pages/admin/Internships';
import AdminInterviews from './pages/admin/Interviews';

// Student pages
import StudentDashboard from './pages/student/Dashboard';
import StudentInternships from './pages/student/Internships';
import StudentApplications from './pages/student/Applications';
import StudentInterviews from './pages/student/Interviews';
import StudentProfile from './pages/student/Profile';

// Company pages
import CompanyDashboard from './pages/company/Dashboard';
import CompanyInternships from './pages/company/Internships';
import CompanyApplications from './pages/company/Applications';
import CompanyInterviews from './pages/company/Interviews';
import CompanyProfile from './pages/company/Profile';

const HomeRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={`/${user.role}/dashboard`} replace />;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<HomeRedirect />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/unauthorized" element={<Unauthorized />} />

    {/* Admin Routes */}
    <Route path="/admin" element={<ProtectedRoute roles={['admin']}><DashboardLayout><Navigate to="/admin/dashboard" /></DashboardLayout></ProtectedRoute>} />
    <Route path="/admin/dashboard" element={<ProtectedRoute roles={['admin']}><DashboardLayout><AdminDashboard /></DashboardLayout></ProtectedRoute>} />
    <Route path="/admin/students" element={<ProtectedRoute roles={['admin']}><DashboardLayout><AdminStudents /></DashboardLayout></ProtectedRoute>} />
    <Route path="/admin/companies" element={<ProtectedRoute roles={['admin']}><DashboardLayout><AdminCompanies /></DashboardLayout></ProtectedRoute>} />
    <Route path="/admin/internships" element={<ProtectedRoute roles={['admin']}><DashboardLayout><AdminInternships /></DashboardLayout></ProtectedRoute>} />
    <Route path="/admin/interviews" element={<ProtectedRoute roles={['admin']}><DashboardLayout><AdminInterviews /></DashboardLayout></ProtectedRoute>} />

    {/* Student Routes */}
    <Route path="/student/dashboard" element={<ProtectedRoute roles={['student']}><DashboardLayout><StudentDashboard /></DashboardLayout></ProtectedRoute>} />
    <Route path="/student/internships" element={<ProtectedRoute roles={['student']}><DashboardLayout><StudentInternships /></DashboardLayout></ProtectedRoute>} />
    <Route path="/student/applications" element={<ProtectedRoute roles={['student']}><DashboardLayout><StudentApplications /></DashboardLayout></ProtectedRoute>} />
    <Route path="/student/interviews" element={<ProtectedRoute roles={['student']}><DashboardLayout><StudentInterviews /></DashboardLayout></ProtectedRoute>} />
    <Route path="/student/profile" element={<ProtectedRoute roles={['student']}><DashboardLayout><StudentProfile /></DashboardLayout></ProtectedRoute>} />

    {/* Company Routes */}
    <Route path="/company/dashboard" element={<ProtectedRoute roles={['company']}><DashboardLayout><CompanyDashboard /></DashboardLayout></ProtectedRoute>} />
    <Route path="/company/internships" element={<ProtectedRoute roles={['company']}><DashboardLayout><CompanyInternships /></DashboardLayout></ProtectedRoute>} />
    <Route path="/company/applications" element={<ProtectedRoute roles={['company']}><DashboardLayout><CompanyApplications /></DashboardLayout></ProtectedRoute>} />
    <Route path="/company/interviews" element={<ProtectedRoute roles={['company']}><DashboardLayout><CompanyInterviews /></DashboardLayout></ProtectedRoute>} />
    <Route path="/company/profile" element={<ProtectedRoute roles={['company']}><DashboardLayout><CompanyProfile /></DashboardLayout></ProtectedRoute>} />

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
      <AppRoutes />
    </AuthProvider>
  </BrowserRouter>
);

export default App;
