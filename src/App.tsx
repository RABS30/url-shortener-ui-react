import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import HelloWorld from './components/HelloWorld'
import AuthCallbackPage from './pages/auth/AuthCallbackPage'
import LoginPage from './pages/auth/LoginPage'
import LoadingPage from './components/utils/Loading'
import VerifyOTPPage from './pages/auth/VerificationOTP'
import ProtectedRoute from './components/auth/ProtectedRoute'
import AuthProvider from './context/AuthProvider'
import GuestOnly from './components/auth/GuestOnly'
import { ToastProvider } from './context/ToastProvider'
import Navbar from './context/NavbarProdiver'
import LandingPage from './pages/landing/LandingPage'
import MainLayout from './layout/MainLayout'




export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Routes>
          <Route element={<AuthProvider> <Outlet />  </AuthProvider> }>
            <Route element={<ProtectedRoute />}>
              <Route element={<MainLayout />}>
                <Route path="/dashboard" element={<HelloWorld />} />
              </Route>
            </Route>

            <Route element={<GuestOnly />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/" element={<LandingPage />} />
            </Route>
          </Route>

            <Route path="/loading" element={<LoadingPage />} />
            <Route path="navbar" element={<Navbar />} />
            <Route path="/verify" element={<VerifyOTPPage />} />
          <Route path="/auth/callback" element={<AuthCallbackPage />} />
        </Routes>
      </ToastProvider>
    </BrowserRouter>
  );
}