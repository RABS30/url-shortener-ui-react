import { useState, type ChangeEvent } from "react";
import { Link2, Mail, ArrowLeft } from "lucide-react";
import { RequestResetPasswordAPI } from "../../api/auth";
import { getErrorMessage } from "../../api/helpers";
import useToast from "../../hooks/useToast";
import { useNavigate } from "react-router-dom";

export default function ForgetPasswordPage() {
  const navigate = useNavigate();
  const {showToast} = useToast();

  const [email, setEmail] = useState("");
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
  e.preventDefault();

  try {
    const response = await RequestResetPasswordAPI(email);
    showToast(response.data.message, "info")
    setIsSent(true);
  }catch (error) {
    const errMessage = getErrorMessage(error);
    showToast(errMessage, "error")
  }
};

  const handleBackToLogin = () => {
    navigate("/login")
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm bg-white p-8 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-center gap-2 text-gray-800 font-semibold mb-6">
          <Link2 size={20} className="text-blue-600" />
          <span>Shorter</span>
        </div>

        {!isSent ? (
          <>
            <h1 className="text-xl font-semibold text-center text-gray-900 mb-1">
              Lupa Password?
            </h1>
            <p className="text-sm text-center text-gray-500 mb-6">
              Masukkan email akun kamu, kami akan kirimkan link untuk reset
              password.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm text-gray-700 mb-1">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={handleChange}
                  placeholder="nama@email.com"
                  required
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button type="submit" className="w-full bg-blue-600 text-white text-sm font-medium py-2 rounded-md hover:bg-blue-700 transition">
                Submit
              </button>
            </form>
          </>
        ) : (
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-4">
              <Mail size={22} className="text-blue-600" />
            </div>
            <h1 className="text-lg font-semibold text-gray-900 mb-1">
              Cek Email Kamu
            </h1>
            <p className="text-sm text-gray-500 mb-2">
              Kami telah mengirimkan link reset password ke
            </p>
            <p className="text-sm font-medium text-gray-800 mb-6">{email}</p>
            <p className="text-xs text-gray-400">
              Tidak menerima email? Cek folder spam atau{" "}
              <button
                onClick={() => setIsSent(false)}
                className="text-blue-600 hover:underline"
              >
                coba kirim ulang
              </button>
            </p>
          </div>
        )}

        <button
          onClick={handleBackToLogin}
          className="w-full flex items-center justify-center gap-1 text-sm text-gray-500 hover:text-gray-700 mt-6"
        >
          <ArrowLeft size={16} />
          Kembali ke Login
        </button>
      </div>
    </div>
  );
}