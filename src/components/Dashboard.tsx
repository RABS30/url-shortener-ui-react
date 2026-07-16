import { Plus, Copy, ExternalLink, Link2, MousePointerClick, CheckCircle, BarChart3 } from "lucide-react";
import { useState } from "react";

interface ShortUrl {
  id: string;
  shortCode: string;
  originalUrl: string;
  clicks: number;
  isActive: boolean;
  createdAt: string; 
}

const urls: ShortUrl[] = [
  {
    id: "1",
    shortCode: "promo25",
    originalUrl: "https://tokoku.com/promo/diskon-25-persen-akhir-tahun",
    clicks: 1284,
    isActive: true,
    createdAt: "2026-06-01",
  },
  {
    id: "2",
    shortCode: "webinar",
    originalUrl: "https://event.tokoku.com/webinar-digital-marketing-2026",
    clicks: 872,
    isActive: true,
    createdAt: "2026-05-20",
  },
  {
    id: "3",
    shortCode: "katalog",
    originalUrl: "https://tokoku.com/katalog-produk-terbaru-juli",
    clicks: 540,
    isActive: false,
    createdAt: "2026-05-10",
  },
  {
    id: "4",
    shortCode: "cs-wa",
    originalUrl: "https://wa.me/6281234567890",
    clicks: 331,
    isActive: true,
    createdAt: "2026-04-28",
  },
  {
    id: "5",
    shortCode: "survey",
    originalUrl: "https://forms.tokoku.com/survey-kepuasan-pelanggan",
    clicks: 122,
    isActive: false,
    createdAt: "2026-04-15",
  },
];

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function Dashboard() {
  const topUrls = [...urls].sort((a, b) => b.clicks - a.clicks).slice(0, 5);

  // Kalkulasi data statistik dinamis
  const totalUrls = urls.length;
  const totalClicks = urls.reduce((sum, item) => sum + item.clicks, 0);
  const activeUrls = urls.filter((url) => url.isActive).length;

 

  const handleViewDetail = (shortUrlId: string) => {
    console.log("Lihat detail:", shortUrlId);
  };

  const handleCopy = (shortCode: string) => {
    console.log("Copy:", shortCode);
  };





    // 1. Siapkan state di dalam komponen Anda
    const [originalUrl, setOriginalUrl] = useState("");
    const [customAlias, setCustomAlias] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    // 2. Handler fungsi submit
    const handleCreateUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!originalUrl) return;

    setIsSubmitting(true);
    try {
        // Jalankan logika API Anda di sini
        // Contoh: await api.createShortUrl({ originalUrl, customAlias });
        
        // Reset form setelah berhasil
        setOriginalUrl("");
        setCustomAlias("");
    } catch (error) {
        console.error("Gagal menyingkat URL:", error);
    } finally {
        setIsSubmitting(false);
    }
    };



  return (
    <div className="w-full px-4 sm:px-6 lg:px-12 py-8">
      
      {/* 2. STATS CARD CAROUSEL / GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Card 1: Total URL */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-sm font-medium text-gray-500">Total URL</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">{totalUrls}</h3>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <Link2 size={24} />
          </div>
        </div>

        {/* Card 2: Total Klik */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-sm font-medium text-gray-500">Total Klik</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">
              {totalClicks.toLocaleString("id-ID")}
            </h3>
          </div>
          <div className="p-3 bg-green-50 text-green-600 rounded-lg">
            <MousePointerClick size={24} />
          </div>
        </div>

        {/* Card 3: Link Aktif */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-sm font-medium text-gray-500">Link Aktif</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">
              {activeUrls} <span className="text-sm font-normal text-gray-400">/ {totalUrls}</span>
            </h3>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
            <CheckCircle size={24} />
          </div>
        </div>
      </div>

      {/* 3. QUICK SHORTEN FORM (Pintasan Cepat Buat Link) */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-8 shadow-sm">
            <h2 className="text-md font-semibold text-gray-900 mb-3">Buat URL Baru</h2>
            <form onSubmit={handleCreateUrl} className="flex flex-col sm:flex-row gap-3">
            <input
                type="url"
                value={originalUrl}
                onChange={(e) => setOriginalUrl(e.target.value)}
                placeholder="Tempel tautan panjang di sini (cth: https://tokoku.com/promo-akhir-tahun)..."
                required
                disabled={isSubmitting}
                className="flex-1 px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50/50 disabled:opacity-50"
            />
            <input
                type="text"
                value={customAlias}
                onChange={(e) => setCustomAlias(e.target.value)}
                placeholder="Custom alias (opsional)"
                disabled={isSubmitting}
                className="sm:w-64 px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50/50 disabled:opacity-50"
            />
            <button
                type="submit"
                disabled={isSubmitting}
                className="bg-gray-900 hover:bg-gray-800 disabled:bg-gray-400 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition shrink-0 flex items-center justify-center gap-1"
            >
                {isSubmitting ? "Memproses..." : "Singkatkan"}
            </button>
            </form>
        </div>

      {/* 4. TABEL UTAMA (Ringkasan Performa Teratas) */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center gap-2">
          <BarChart3 size={18} className="text-gray-500" />
          <h2 className="text-md font-semibold text-gray-900">Performa Link Teratas (Top 5)</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50/70 text-left text-gray-500">
                <th className="px-6 py-3.5 font-medium">Short Code</th>
                <th className="px-6 py-3.5 font-medium">Original URL</th>
                <th className="px-6 py-3.5 font-medium text-right">Klik</th>
                <th className="px-6 py-3.5 font-medium">Status</th>
                <th className="px-6 py-3.5 font-medium">Dibuat</th>
                <th className="px-6 py-3.5 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {topUrls.map((url) => (
                <tr
                  key={url.id}
                  className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono font-semibold text-blue-600 bg-blue-50/50 px-2 py-1 rounded">
                        /{url.shortCode}
                      </span>
                      <button
                        onClick={() => handleCopy(url.shortCode)}
                        aria-label="Copy short code"
                        className="text-gray-400 hover:text-blue-600 transition p-1 rounded hover:bg-gray-100"
                      >
                        <Copy size={14} />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 max-w-md">
                    <a
                      href={url.originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={url.originalUrl}
                      className="flex items-center gap-1 text-gray-600 hover:text-blue-600 truncate"
                    >
                      <span className="truncate">{url.originalUrl}</span>
                      <ExternalLink size={12} className="shrink-0 opacity-60" />
                    </a>
                  </td>
                  <td className="px-6 py-4 text-right font-semibold text-gray-800">
                    {url.clicks.toLocaleString("id-ID")}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium border ${
                        url.isActive
                          ? "border-green-200 bg-green-50 text-green-700"
                          : "border-gray-200 bg-gray-100 text-gray-500"
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${url.isActive ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                      {url.isActive ? "Aktif" : "Nonaktif"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 whitespace-nowrap">
                    {formatDate(url.createdAt)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleViewDetail(url.id)}
                      className="text-blue-600 hover:text-blue-800 hover:underline whitespace-nowrap font-semibold"
                    >
                      Lihat Detail
                    </button>
                  </td>
                </tr>
              ))}

              {topUrls.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-16 text-center text-gray-400">
                    <p className="text-base font-medium">Belum ada short URL.</p>
                    <p className="text-sm text-gray-400 mt-1">Buat URL pertama Anda menggunakan form di atas!</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tombol melayang versi mobile */}
      <button
        onClick={handleCreateUrl}
        className="sm:hidden mt-6 w-full flex items-center justify-center gap-1.5 bg-blue-600 text-white text-sm font-semibold px-4 py-3 rounded-lg hover:bg-blue-700 transition shadow-md"
      >
        <Plus size={18} />
        Buat URL Baru
      </button>
    </div>
  );
}