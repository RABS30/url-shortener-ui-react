import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import AuthCallbackPage from './pages/auth/AuthCallbackPage'
import LoginPage from './pages/auth/LoginPage'
import LoadingPage from './components/utils/Loading'
import VerifyOTPPage from './pages/auth/VerificationOTP'
import ProtectedRoute from './components/auth/ProtectedRoute'
import AuthProvider from './context/AuthProvider'
import GuestOnly from './components/auth/GuestOnly'
import { ToastProvider } from './context/ToastProvider'
import Navbar from './components/utils/Navbar'
import LandingPage from './pages/landing/LandingPage'
import MainLayout from './layout/MainLayout'
import Dashboard from './pages/landing/DashboardPage'
import CreateShortUrl from './components/CreateShortUrl'
import ProfilePage from './pages/auth/ProfilePage'
import ChangePasswordPage from './pages/auth/ChangePasswordPage'
import ResetPasswordPage from './components/auth/ResetPasswordPage';
import ForgetPasswordPage from './components/auth/ForgetPasswordPage';
import DetailShortUrlPage from './pages/DetailShortUrlPage';




export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Routes>
          <Route element={<AuthProvider> <Outlet />  </AuthProvider> }>
            <Route element={<ProtectedRoute />}>
              <Route element={<MainLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/create-short-url" element={<CreateShortUrl />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/profile/change-password" element={<ChangePasswordPage />} />  
                <Route path="/:shortCode/detail" element={<DetailShortUrlPage />} />  
                <Route path="/detail" element={<DetailShortUrlPage />} />  
              </Route>
            </Route>

            <Route element={<GuestOnly />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/" element={<LandingPage />} />
            </Route>
          </Route>


            <Route path="/loading" element={<LoadingPage />} />
            <Route path="/forget-password" element={<ForgetPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="navbar" element={<Navbar />} />
            <Route path="/verify" element={<VerifyOTPPage />} />
            <Route path="/auth/callback" element={<AuthCallbackPage />} />
        </Routes>
      </ToastProvider>
    </BrowserRouter>
  );
}