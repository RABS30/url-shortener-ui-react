import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HelloWorld from './components/HelloWorld'
import AuthCallbackPage from './pages/auth/AuthCallbackPage'
import LoginPage from './pages/auth/LoginPage'
import LoadingPage from './components/utils/Loading'
import VerifyOTPPage from './pages/auth/VerificationOTP'




export default function App() {
  return (

    <BrowserRouter>
    <Routes>
      <Route path="/dashboard" element={<HelloWorld />} />

      <Route path="/login" element={<LoginPage />} />
      <Route path="/auth/callback" element={<AuthCallbackPage />} />
      
      <Route path="/loading" element={<LoadingPage />} />
      <Route path="/verify" element={<VerifyOTPPage />} />
    </Routes>
    
  </BrowserRouter>
  )
  
}
