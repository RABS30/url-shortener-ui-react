import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { Link2, Eye, EyeOff } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ResetPasswordAPI } from "../../api/auth";
import useToast from "../../hooks/useToast";
import { getErrorMessage } from "../../api/helpers";

interface ResetPasswordForm {
  newPassword1: string;
  newPassword2: string;
}

export default function ResetPasswordPage() {
  const [form, setForm] = useState<ResetPasswordForm>({
    newPassword1: "",
    newPassword2: "",
  });

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { showToast } = useToast();


  const [showPassword1, setShowPassword1] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (form.newPassword1 !== form.newPassword2) {
      setError("Password tidak cocok, coba periksa lagi.");
      return;
    }

    try {
      const response = await ResetPasswordAPI(searchParams.get("token"), {
        new_password1 : form.newPassword1,
        new_password2 : form.newPassword2
      })

      showToast(response.data.message, "info")
    
      setIsSuccess(true);
    }catch(error){
      const errMessage = getErrorMessage(error)
      showToast(errMessage, "error")
    }

  };

  const handleGoToLogin = () => {
    navigate("/login")

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm bg-white p-8 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-center gap-2 text-gray-800 font-semibold mb-6">
          <Link2 size={20} className="text-blue-600" />
          <span>Shorter</span>
        </div>

        {!isSuccess ? (
          <>
            <h1 className="text-xl font-semibold text-center text-gray-900 mb-1">
              Buat Password Baru
            </h1>
            <p className="text-sm text-center text-gray-500 mb-6">
              Masukkan password baru untuk akun kamu.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Password baru */}
              <div>
                <label htmlFor="newPassword1" className="block text-sm text-gray-700 mb-1">
                  Password Baru
                </label>
                <div className="relative">
                  <input
                    id="newPassword1"
                    name="newPassword1"
                    type={showPassword1 ? "text" : "password"}
                    value={form.newPassword1}
                    onChange={handleChange}
                    placeholder="Masukkan password baru"
                    required
                    className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword1((prev) => !prev)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    aria-label={showPassword1 ? "Sembunyikan password" : "Tampilkan password"}
                  >
                    {showPassword1 ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Konfirmasi password baru */}
              <div>
                <label htmlFor="newPassword2" className="block text-sm text-gray-700 mb-1">
                  Konfirmasi Password Baru
                </label>
                <div className="relative">
                  <input
                    id="newPassword2"
                    name="newPassword2"
                    type={showPassword2 ? "text" : "password"}
                    value={form.newPassword2}
                    onChange={handleChange}
                    placeholder="Ulangi password baru"
                    required
                    className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword2((prev) => !prev)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    aria-label={showPassword2 ? "Sembunyikan password" : "Tampilkan password"}
                  >
                    {showPassword2 ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <button
                type="submit"
                className="w-full bg-blue-600 text-white text-sm font-medium py-2 rounded-md hover:bg-blue-700 transition"
              >
                Simpan Password Baru
              </button>
            </form>
          </>
        ) : (
          <div className="text-center">
            <h1 className="text-lg font-semibold text-gray-900 mb-1">
              Password Berhasil Diubah
            </h1>
            <p className="text-sm text-gray-500 mb-6">
              Silakan login kembali menggunakan password baru kamu.
            </p>
            <button
              onClick={handleGoToLogin}
              className="w-full bg-blue-600 text-white text-sm font-medium py-2 rounded-md hover:bg-blue-700 transition"
            >
              Ke Halaman Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}