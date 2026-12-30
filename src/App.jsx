import React from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import DashboardLayout from './layouts/DashboardLayout'
import ProtectedRoute from './components/ProtectedRoute'
import RoleProtectedRoute from './components/RoleProtectedRoute'

import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Register from './pages/Register'
import ParentRegistration from './pages/ParentRegistration'
import TeacherRegistration from './pages/TeacherRegistration'
import StudentProfile from './pages/StudentProfile'
import Messaging from './pages/Messaging'
import AcademicProgress from './pages/AcademicProgress'
import Attendance from './pages/Attendance'
import FeeManagement from './pages/FeeManagement'
import Events from './pages/Events'
import MeetingScheduler from './pages/MeetingScheduler'
import Reports from './pages/Reports'
import Homework from './pages/Homework'
import BehaviorTracking from './pages/BehaviorTracking'
import PhotoGallery from './pages/PhotoGallery'
import AdminDashboard from './pages/AdminDashboard'
import ParentDashboard from './pages/ParentDashboard'
import TeacherDashboard from './pages/TeacherDashboard'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout><Dashboard /></MainLayout>} />
      <Route path="/login" element={<MainLayout><Login /></MainLayout>} />
      <Route path="/register" element={<MainLayout><Register /></MainLayout>} />
      <Route path="/parent-registration" element={<MainLayout><ParentRegistration /></MainLayout>} />
      <Route path="/teacher-registration" element={<MainLayout><TeacherRegistration /></MainLayout>} />

      <Route path="/parent-dashboard" element={<RoleProtectedRoute allowedRoles={['parent', 'admin']}><DashboardLayout><ParentDashboard /></DashboardLayout></RoleProtectedRoute>} />
      <Route path="/teacher-dashboard" element={<RoleProtectedRoute allowedRoles={['teacher', 'admin']}><DashboardLayout><TeacherDashboard /></DashboardLayout></RoleProtectedRoute>} />
      <Route path="/admin-dashboard" element={<RoleProtectedRoute allowedRoles={['admin']}><DashboardLayout><AdminDashboard /></DashboardLayout></RoleProtectedRoute>} />

      <Route path="/students/:id" element={<ProtectedRoute><DashboardLayout><StudentProfile /></DashboardLayout></ProtectedRoute>} />
      <Route path="/messaging" element={<ProtectedRoute><DashboardLayout><Messaging /></DashboardLayout></ProtectedRoute>} />
      <Route path="/academics" element={<ProtectedRoute><DashboardLayout><AcademicProgress /></DashboardLayout></ProtectedRoute>} />
      <Route path="/attendance" element={<ProtectedRoute><DashboardLayout><Attendance /></DashboardLayout></ProtectedRoute>} />
      <Route path="/fees" element={<ProtectedRoute><DashboardLayout><FeeManagement /></DashboardLayout></ProtectedRoute>} />
      <Route path="/events" element={<ProtectedRoute><DashboardLayout><Events /></DashboardLayout></ProtectedRoute>} />
      <Route path="/meetings" element={<ProtectedRoute><DashboardLayout><MeetingScheduler /></DashboardLayout></ProtectedRoute>} />
      <Route path="/homework" element={<ProtectedRoute><DashboardLayout><Homework /></DashboardLayout></ProtectedRoute>} />
      <Route path="/behavior" element={<ProtectedRoute><DashboardLayout><BehaviorTracking /></DashboardLayout></ProtectedRoute>} />
      <Route path="/gallery" element={<ProtectedRoute><DashboardLayout><PhotoGallery /></DashboardLayout></ProtectedRoute>} />
      <Route path="/reports" element={<ProtectedRoute><DashboardLayout><Reports /></DashboardLayout></ProtectedRoute>} />
    </Routes>
  )
}
