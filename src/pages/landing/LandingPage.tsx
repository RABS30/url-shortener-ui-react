import { Link2, Zap, BarChart3, Link as LinkIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
    const navigate = useNavigate()

    const onLoginClick = () => {
        navigate("/login")
    }
    const onRegisterClick = () => {
        navigate("/login")
    }


    return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Navbar publik */}
      <nav className="border-b border-gray-200">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <a href="/" className="flex items-center gap-2 text-gray-800 font-semibold">
              <Link2 size={20} className="text-blue-600" />
              <span>Shorter</span>
            </a>

            <div className="flex items-center gap-2">
              <button
                onClick={onLoginClick}
                className="text-sm text-gray-600 hover:text-gray-900 px-3 py-1.5"
              >
                Masuk
              </button>
              <button
                onClick={onRegisterClick}
                className="bg-blue-600 text-white text-sm font-medium px-4 py-1.5 rounded-md hover:bg-blue-700 transition"
              >
                Daftar
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero section */}
      <section className="flex-1 flex items-center">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24 max-w-3xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Persingkat URL-mu dalam sekejap
          </h1>
          <p className="text-gray-500 text-base sm:text-lg mb-8">
            Buat tautan pendek, lacak jumlah klik, dan kelola semua link kamu
            dalam satu dashboard sederhana.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onRegisterClick}
              className="w-full sm:w-auto bg-blue-600 text-white text-sm font-medium px-6 py-2.5 rounded-md hover:bg-blue-700 transition"
            >
              Daftar Gratis
            </button>
            <button
              onClick={onLoginClick}
              className="w-full sm:w-auto border border-gray-300 text-gray-700 text-sm font-medium px-6 py-2.5 rounded-md hover:bg-gray-50 transition"
            >
              Sudah Punya Akun
            </button>
          </div>
        </div>
      </section>

      {/* Features section */}
      <section className="border-t border-gray-100 bg-gray-50">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-14 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
              <div className="w-10 h-10 rounded-md bg-blue-50 flex items-center justify-center mx-auto mb-3">
                <LinkIcon size={20} className="text-blue-600" />
              </div>
              <h3 className="text-sm font-semibold text-gray-800 mb-1">
                Tautan Singkat
              </h3>
              <p className="text-sm text-gray-500">
                Ubah URL panjang jadi tautan pendek yang mudah dibagikan.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
              <div className="w-10 h-10 rounded-md bg-blue-50 flex items-center justify-center mx-auto mb-3">
                <BarChart3 size={20} className="text-blue-600" />
              </div>
              <h3 className="text-sm font-semibold text-gray-800 mb-1">
                Analytics Real-time
              </h3>
              <p className="text-sm text-gray-500">
                Pantau jumlah klik setiap tautan langsung dari dashboard.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
              <div className="w-10 h-10 rounded-md bg-blue-50 flex items-center justify-center mx-auto mb-3">
                <Zap size={20} className="text-blue-600" />
              </div>
              <h3 className="text-sm font-semibold text-gray-800 mb-1">
                Cepat & Gratis
              </h3>
              <p className="text-sm text-gray-500">
                Buat tautan dalam hitungan detik, tanpa biaya apapun.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} Shorter. All rights reserved.
        </div>
      </footer>
    </div>
  );
}