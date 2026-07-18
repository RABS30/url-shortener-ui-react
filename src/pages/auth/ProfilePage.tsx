import { useState } from "react";
import { LogOut, ShieldCheck, Mail, Calendar, KeyRound, UserCog, ChevronRight } from "lucide-react";
import ConfirmDialog from "../../components/ConfirmDialog";
import { useNavigate } from "react-router-dom";
import formatDate from "../../components/utils/FormatDate";
import { useAuth } from "../../hooks/useAuth";
import LogoutAPI from "../../api/auth";
import useToast from "../../hooks/useToast";
import Loading from "../../components/utils/Loading";


export default function ProfilePage() {
  const navigate = useNavigate()
  const {user, setUser} = useAuth()
  const {showToast} = useToast()

  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false)

  const handleGoToChangePassword = () => {
    navigate("/profile/change-password")
  };

  const handleGoToUpdateProfile = () => {
    // TODO: navigate("/profile/edit")
    console.log("Ke halaman update profil");
  };

  const handleLogout = async () => {
    if (isLoading) return; 

    setIsLoading(true);
    const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    try {
      // Jalankan API dan delay 3 detik secara bersamaan
      const [response] = await Promise.all([LogoutAPI(), delay(3000)]);
      showToast(response.data.message || "Logout berhasil");
      setUser(null);
    } catch {
      // Jika error (misal token sudah hilang), tetap tunggu genap 3 detik
      await delay(3000);
      showToast("Anda belum login", "warning");
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  if(!user) return null
  if (isLoading) {
    return (
      <Loading/>
    )
  }
  return (
    <div className="w-full space-y-6">
      <h1 className="text-xl font-semibold text-gray-900">Profil Saya</h1>

      {/* Kartu detail user */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 text-xl font-semibold">
            {/* {user.name.charAt(0).toUpperCase()} */}
            {user.email.charAt(0).toUpperCase()}
          </div>
          <div>
            {/* <p className="text-base font-semibold text-gray-900">{user.name}</p> */}
            <p className="text-base font-semibold text-gray-900">{user.email}</p>
            {/* <p className="text-sm text-gray-500">{user.email}</p> */}
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-2 text-gray-600">
            <Mail size={16} className="text-gray-400" />
            <span>{user.email}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <ShieldCheck
              size={16}
              className={user.is_verified ? "text-green-500" : "text-gray-400"}
            />
            <span>
              {user.is_verified ? "Email terverifikasi" : "Email belum diverifikasi"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar size={16} className="text-gray-400" />
            <span>Bergabung sejak {formatDate(user.created_at)}</span>
          </div>
        </div>
      </div>

      {/* Menu aksi: update profil & ganti password */}
      <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
        <button
          onClick={handleGoToUpdateProfile}
          className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition"
        >
          <div className="flex items-center gap-3">
            <UserCog size={18} className="text-gray-400" />
            <div>
              <p className="text-sm font-medium text-gray-800">Update Profil</p>
              <p className="text-sm text-gray-500">Ubah nama dan informasi akun</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-gray-300" />
        </button>

        <button
          onClick={handleGoToChangePassword}
          className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition"
        >
          <div className="flex items-center gap-3">
            <KeyRound size={18} className="text-gray-400" />
            <div>
              <p className="text-sm font-medium text-gray-800">Ganti Password</p>
              <p className="text-sm text-gray-500">Perbarui password akun kamu</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-gray-300" />
        </button>
      </div>

      {/* Kartu logout */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-800">Keluar dari akun</p>
          <p className="text-sm text-gray-500">
            Kamu akan diarahkan kembali ke halaman login.
          </p>
        </div>
        <button
          onClick={() => setShowLogoutConfirm(true)}
          className="flex items-center gap-1.5 border border-red-300 text-red-600 text-sm font-medium px-3 py-2 rounded-md hover:bg-red-50 transition"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>

      <ConfirmDialog isOpen={showLogoutConfirm} title="Keluar dari akun?" message="Kamu perlu login kembali untuk mengakses dashboard." confirmText="Ya, Logout" cancelText="Batal" variant="danger" onConfirmHandle={handleLogout} onCancelHandle={() => setShowLogoutConfirm(false)}/>

    </div>
  );
}