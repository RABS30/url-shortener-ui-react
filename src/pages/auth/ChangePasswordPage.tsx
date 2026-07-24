import { useState, type BaseSyntheticEvent, type ChangeEvent } from "react";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import ConfirmDialog from "../../components/utils/ConfirmDialog";
import { useNavigate } from "react-router-dom";
import useToast from "../../hooks/useToast";
import { ChangePasswordAPI } from "../../api/auth";
import { getErrorMessage } from "../../api/helpers";
import type { ChangePassword } from "../../api/types";

export default function ChangePasswordPage() {
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [form, setForm] = useState<ChangePassword>({
    current_password: "",
    new_password1: "",
    new_password2: "",
  });


  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSaveConfirm, setShowSaveConfirm] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: BaseSyntheticEvent) => {
    e.preventDefault();

    if (form.new_password1 !== form.new_password2) {
      showToast("passwords do not match", "error")      
      return;
    }

    setShowSaveConfirm(true);
  };

  const handleConfirmSave = async () => {
    try {
      const response = await ChangePasswordAPI(form)
      
      showToast(response.data.message, "success")

      navigate("/dashboard")
    }catch(error){
      const errMessage = getErrorMessage(error)
      showToast(errMessage, "error")
      
      setShowSaveConfirm(false);    }
  };

  const handleBack = () => {
    navigate("/profile")
  };

  return (
    <div className="w-full min-h-[calc(100vh-56px)] flex items-center justify-center">
      <div className="w-full max-w-md space-y-4">

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h1 className="text-lg font-semibold text-gray-900 mb-1">Ganti Password</h1>
        <p className="text-sm text-gray-500 mb-5">
          Masukkan password saat ini dan password baru kamu.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Password saat ini */}
          <div>
            <label htmlFor="current_password" className="block text-sm text-gray-700 mb-1">
              Password Saat Ini
            </label>
            <div className="relative">
              <input
                id="current_password"
                name="current_password"
                type={showCurrent ? "text" : "password"}
                value={form.current_password}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => setShowCurrent((prev) => !prev)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label={showCurrent ? "Sembunyikan password" : "Tampilkan password"}
              >
                {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Password baru */}
          <div>
            <label htmlFor="new_password1" className="block text-sm text-gray-700 mb-1">
              Password Baru
            </label>
            <div className="relative">
              <input
                id="new_password1"
                name="new_password1"
                type={showNew ? "text" : "password"}
                value={form.new_password1}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => setShowNew((prev) => !prev)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label={showNew ? "Sembunyikan password" : "Tampilkan password"}
              >
                {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Konfirmasi password baru */}
          <div>
            <label htmlFor="new_password2" className="block text-sm text-gray-700 mb-1">
              Konfirmasi Password Baru
            </label>
            <div className="relative">
              <input
                id="new_password2"
                name="new_password2"
                type={showConfirm ? "text" : "password"}
                value={form.new_password2}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label={showConfirm ? "Sembunyikan password" : "Tampilkan password"}
              >
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <button type="button" onClick={handleBack} className="flex items-center gap-1.5 border border-red-300 text-red-600 text-sm font-medium px-4 py-2 rounded-md hover:bg-red-50 transition">
              <ArrowLeft size={16} />
              Kembali ke Profile
            </button>

            <button
              type="submit"
              className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-blue-700 transition"
            >
              Simpan Password Baru
            </button>
          </div>
        </form>
      </div>

        <ConfirmDialog isOpen={showSaveConfirm} title="Ganti password?" message="Password lama tidak akan bisa dipakai lagi untuk login setelah ini." confirmText="Ya, Ganti" cancelText="Batal" onConfirmHandle={handleConfirmSave} onCancelHandle={() => setShowSaveConfirm(false)}/>
      </div>
    </div>
  );
}