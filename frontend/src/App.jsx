import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import ProtectedRoute from './routes/ProtectedRoute'
import Landing from './pages/Landing'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'
import ResetPassword from './pages/auth/ResetPassword'
import MemberDashboard from './pages/member/MemberDashboard'
import AdminDashboard from './pages/admin/AdminDashboard'
import Workouts from './pages/member/Workouts'
import Diet from './pages/member/Diet'
import Notifications from './pages/member/NotificationsPage'
import AttendancePage from './pages/member/AttendancePage'
import PaymentsPage from './pages/member/PaymentsPage'
import ProfilePage from './pages/member/ProfilePage'

const RootRedirect = () => {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" />
  return user.role === 'admin' ? <Navigate to="/admin" /> : <Navigate to="/dashboard" />
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

          <Route path="/dashboard" element={
            <ProtectedRoute>
              <MemberDashboard />
            </ProtectedRoute>
          } />

          <Route path="/dashboard/workouts" element={
            <ProtectedRoute>
              <Workouts />
            </ProtectedRoute>
          } />

          <Route path="/dashboard/diet" element={
            <ProtectedRoute>
              <Diet />
            </ProtectedRoute>
          } />

          <Route path="/dashboard/attendance" element={
            <ProtectedRoute>
              <AttendancePage />
            </ProtectedRoute>
          } />

          <Route path="/dashboard/payments" element={
            <ProtectedRoute>
              <PaymentsPage />
            </ProtectedRoute>
          } />

          <Route path="/dashboard/profile" element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          } />

          <Route path="/dashboard/notifications" element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          } />

          <Route path="/landing" element={<Landing />} />

          <Route path="/admin" element={
            <ProtectedRoute adminOnly={true}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App