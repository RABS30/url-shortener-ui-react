import { useState } from "react";
import { Link2, Menu, X, LogOut, Plus, User } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import LogoutAPI from "../../api/auth";
import useToast from "../../hooks/useToast";
import Loading from "./Loading";

export default function Navbar() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const onCreateUrl = () => {
    navigate("/create-short-url");
  };

  const onDashboard = () => {
    navigate("/dashboard");
  };

  const onProfile = () => {
    navigate("/profile");
  };

  const onLogout = async () => {
    if (isLoggingOut) return; 

    setIsLoggingOut(true);
    const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    try {
      // Jalankan API dan delay 3 detik secara bersamaan
      const [response] = await Promise.all([LogoutAPI(), delay(3000)]);
      showToast(response.data.message || "Logout berhasil");
      setUser(null);
      navigate("/login");
    } catch {
      // Jika error (misal token sudah hilang), tetap tunggu genap 3 detik
      await delay(3000);
      showToast("Anda belum login", "warning");
      setUser(null);
      navigate("/login");
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (isLoggingOut) {
    return (
      <Loading />
    )
  }
  
  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          
          {/* Logo / Brand */}
          <a href="/" className="flex items-center gap-2 text-gray-800 font-semibold">
            <Link2 size={20} className="text-blue-600" />
            <span>Shorter</span>
          </a>

          {/* Menu Desktop */}
          <div className="hidden sm:flex items-center gap-4">
            <button onClick={onDashboard} className="text-sm text-gray-600 hover:text-gray-900">
              Dashboard 
            </button>

            <button
              onClick={onCreateUrl}
              className="flex items-center gap-1 bg-blue-600 text-white text-sm font-medium px-3 py-1.5 rounded-md hover:bg-blue-700 transition"
            >
              <Plus size={16} />
              Buat URL
            </button>

            <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
              {user?.email && (
                <button 
                  onClick={onProfile}
                  className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 transition-colors truncate max-w-[180px]"
                  title="Lihat Profil"
                >
                  <User size={16} />
                  <span className="truncate">{user?.email}</span>
                </button>
              )}
              
              <button
                onClick={onLogout}
                disabled={isLoggingOut}
                aria-label="Logout"
                className="group p-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="w-8 h-8 flex items-center justify-center rounded-lg border border-transparent bg-transparent group-hover:border-red-300 transition-colors">
                    <LogOut size={18} className="text-gray-400 group-hover:text-red-600 transition-colors" />
                </div>
              </button>
            </div>
          </div>

          {/* Tombol Hamburger Mobile */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="sm:hidden text-gray-600"
            aria-label="Buka menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Menu Mobile */}
        {mobileOpen && (
          <div className="sm:hidden pb-4 flex flex-col gap-3 border-t border-gray-100 pt-3">
            {user?.email && (
              <button 
                onClick={() => { setMobileOpen(false); onProfile(); }}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 self-start"
              >
                <User size={16} />
                <span>{user?.email} (Profil)</span>
              </button>
            )}

            <button 
              onClick={() => { setMobileOpen(false); onDashboard(); }}
              className="text-left text-sm text-gray-600 hover:text-gray-900"
            >
              Dashboard
            </button>

            <button
              onClick={() => { setMobileOpen(false); onCreateUrl(); }}
              className="flex items-center justify-center gap-1 bg-blue-600 text-white text-sm font-medium px-3 py-2 rounded-md hover:bg-blue-700 transition"
            >
              <Plus size={16} />
              Buat URL
            </button>

            <button
              onClick={onLogout}
              disabled={isLoggingOut}
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-600 disabled:opacity-50"
            >
              {isLoggingOut ? (
                <>
                  <Loading />
                  <span>Logging out...</span>
                </>
              ) : (
                <>
                  <LogOut size={16} />
                  <span>Logout</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}