import { Navigate, createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '../../components/layout/app-layout'
import { LoginPage } from '../../features/auth/pages/login-page'
import { RegisterPage } from '../../features/auth/pages/register-page'
import { AttendancePage } from '../../features/orders/pages/attendance-page'
import { SummaryPage } from '../../features/orders/pages/summary-page'
import { DashboardPage } from '../../features/users/pages/dashboard-page'
import { ChangePasswordPage } from '../../features/users/pages/change-password-page'
import { ProfilePage } from '../../features/users/pages/profile-page'
import { ProtectedRoute, PublicOnlyRoute } from './route-guards'

export const router = createBrowserRouter([
  { element: <PublicOnlyRoute />, children: [
    { path: '/login', element: <LoginPage /> },
    { path: '/register', element: <RegisterPage /> },
  ] },
  { element: <ProtectedRoute />, children: [
    { element: <AppLayout />, children: [
      { path: '/dashboard', element: <DashboardPage /> },
      { path: '/profile', element: <ProfilePage /> },
      { path: '/change-password', element: <ChangePasswordPage /> },
      { path: '/attendance', element: <AttendancePage /> },
      { path: '/summary', element: <SummaryPage /> },
    ] },
  ] },
  { path: '/', element: <Navigate to="/dashboard" replace /> },
  { path: '*', element: <Navigate to="/dashboard" replace /> },
])
