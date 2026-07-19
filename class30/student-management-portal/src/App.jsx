import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { StudentProvider } from './context/StudentContext'
import { ThemeProvider } from './context/ThemeContext'
import { ToastProvider } from './components/ui/Toast'
import Layout from './components/Layout/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import StudentDashboard from './pages/StudentDashboard'
import Students from './pages/Students'
import Grades from './pages/Grades'
import Attendance from './pages/Attendance'
import Cards from './pages/Cards'
import Placements from './pages/Placements'
import Settings from './pages/Settings'

function RequireAuth({ children }) {
  const { session } = useAuth()
  if (!session) return <Navigate to="/login" replace />
  return children
}

function RequireAdmin({ children }) {
  const { session } = useAuth()
  if (!session) return <Navigate to="/login" replace />
  if (session.role !== 'admin') return <Navigate to="/" replace />
  return children
}

function RootPage() {
  const { session } = useAuth()
  if (session?.role === 'student') return <StudentDashboard />
  return <Dashboard />
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<RequireAuth><Layout /></RequireAuth>}>
        <Route index element={<RootPage />} />
        <Route path="students"   element={<RequireAdmin><Students /></RequireAdmin>} />
        <Route path="grades"     element={<Grades />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="cards"      element={<Cards />} />
        <Route path="placements" element={<Placements />} />
        <Route path="settings"   element={<RequireAdmin><Settings /></RequireAdmin>} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <StudentProvider>
            <ToastProvider>
              <AppRoutes />
            </ToastProvider>
          </StudentProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
