import { Plus, Copy, ExternalLink, Link2, MousePointerClick, CheckCircle, BarChart3, Eye, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import formatDate from "../../components/utils/FormatDate";
import { CreateShortUrlAPI, DashboardStatsAPI, DeleteShortUrlAPI } from "../../api/shortUrl";
import useToast from "../../hooks/useToast";
import { getErrorMessage } from "../../api/helpers";
import { delay } from "../../components/utils/Delay";
import type { Stats } from "../../api/types";
import { useNavigate } from "react-router-dom";
import ConfirmDialog from "../../components/utils/ConfirmDialog";


export default function DashboardPage() {
  const { showToast } = useToast();
  const [stats, setStats] = useState<Stats | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{ id: number; shortCode: string } | null>(null);

  const navigate = useNavigate();

  const handleViewDetail = (shortUrlId : number) => {
    navigate(`/${shortUrlId}/detail`)
  };
  const handleCopy = async (shortCode: string) => {
    const fullUrl = `http://localhost:8080/r/${shortCode}`;

    try {
      await navigator.clipboard.writeText(fullUrl);
      showToast("Short URL berhasil disalin!", "success");
    } catch (error) {
      const errMessage = getErrorMessage(error)
      showToast(errMessage  , "error");
    }
  };
  
  const [originalUrl, setOriginalUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreateUrl = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!originalUrl) return;

    setIsSubmitting(true);
    try {
      const [response] = await Promise.all([
        CreateShortUrlAPI({
          original_url: originalUrl,
          custom_short_code: customCode,
        }),
        delay(1000),
      ]);

      showToast(response.data.message, "success");
      setOriginalUrl("");
      setCustomCode("");

      await getStats();
    } catch (error) {
      await delay(1000);
      const errMessage = getErrorMessage(error);
      showToast(errMessage, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (shortUrlId: number) => {
    try {
      const response = await DeleteShortUrlAPI(shortUrlId);
      showToast(response.data.message, "success");
      setShowConfirm(false);
      await getStats(); 
    } catch (error) {
      const errMessage = getErrorMessage(error);
      showToast(errMessage, "error");
      setShowConfirm(false);
    }
  };
  
  const getStats = useCallback(async () => {
    try {
      const response = await DashboardStatsAPI();
      setStats(response.data.data);
    } catch (error) {
      const errMessage = getErrorMessage(error);
      showToast(errMessage, "error");
    }
  }, [showToast]);

  useEffect(() => {
    getStats();
  }, [getStats]);

  return (
    <div className="w-full px-4 sm:px-6 lg:px-12 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-sm font-medium text-gray-500">Total URL</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats?.TotalShortUrls ?? 0}</h3>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <Link2 size={24} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-sm font-medium text-gray-500">Total Click</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">
              {stats?.TotalClicks ?? 0}
            </h3>
          </div>
          <div className="p-3 bg-green-50 text-green-600 rounded-lg">
            <MousePointerClick size={24} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-sm font-medium text-gray-500">Link Active</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">
              {stats?.TotalActiveUrls ?? 0}<span className="text-sm font-normal text-gray-400">/ {stats?.TotalShortUrls ?? 0}</span>
            </h3>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
            <CheckCircle size={24} />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 mb-8 shadow-sm">
        <h2 className="text-md font-semibold text-gray-900 mb-3">Buat URL Baru</h2>
        <form id="create-url-form" onSubmit={handleCreateUrl} className="flex flex-col sm:flex-row gap-3">
          <input
            type="url"
            value={originalUrl}
            onChange={(e) => setOriginalUrl(e.target.value)}
            placeholder="Tempel tautan di sini (cth: https://tokoku.com/promo-akhir-tahun)..."
            required
            disabled={isSubmitting}
            className="flex-1 px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50/50 disabled:opacity-50"
          />
          <input
            type="text"
            value={customCode}
            onChange={(e) => setCustomCode(e.target.value)}
            placeholder="Custom alias (opsional)"
            disabled={isSubmitting}
            className="sm:w-64 px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50/50 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-gray-900 hover:bg-gray-800 disabled:bg-gray-400 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition shrink-0 flex items-center justify-center gap-1"
          >
            {isSubmitting ? "Memproses..." : "Buat Short Url"}
          </button>
        </form>
      </div>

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
                <th className="px-6 py-3.5 font-medium text-right">Click</th>
                {/* <th className="px-6 py-3.5 font-medium">Status</th> */}
                <th className="px-6 py-3.5 font-medium">Created</th>
                <th className="px-6 py-3.5 font-medium">Expired</th>
                <th className="px-6 py-3.5 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {stats?.TopShortUrls?.map((url) => (
                <tr key={url.Id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50">                  
                  <td className="px-6 py-4">
                    <ConfirmDialog isOpen={showConfirm} title="Keluar dari akun?" message="Kamu perlu login kembali untuk mengakses dashboard." confirmText="Ya, Logout" cancelText="Batal" variant="danger" onConfirmHandle={()=> {handleDelete(url.Id)}} onCancelHandle={() => setShowConfirm(false)}/>

                    <div className="flex items-center gap-1.5">
                      <a href={`http://localhost:8080/r/${url.ShortCode}`} target="_blank" rel="noopener noreferrer">
                        <span className="font-mono font-semibold text-blue-600 bg-blue-50/50 px-2 py-1 rounded">
                          /{url.ShortCode}
                        </span> 
                      </a>
                      <button onClick={() => handleCopy(url.ShortCode)} aria-label="Copy short code" className="text-gray-400 hover:text-blue-600 transition p-1 hover:bg-gray-100">
                        <Copy size={14} />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 max-w-md">
                    <a
                      href={url.OriginalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={url.OriginalUrl}
                      className="flex items-center gap-1 text-gray-600 hover:text-blue-600 truncate"
                    >
                      <span className="truncate">{url.OriginalUrl}</span>
                      <ExternalLink size={12} className="shrink-0 opacity-60" />
                    </a>
                  </td>
                  <td className="px-6 py-4 text-right font-semibold text-gray-800">
                    {url.ClickCount}
                  </td>
                  {/* <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium border ${
                        url.isActive
                          ? "border-green-200 bg-green-50 text-green-700"
                          : "border-gray-200 bg-gray-100 text-gray-500"
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${url.isActive ? "bg-green-500" : "bg-gray-400"}`}></span>
                      {url.isActive ? "Aktif" : "Nonaktif"}
                    </span>
                  </td> */}
                  <td className="px-6 py-4 text-gray-500 whitespace-nowrap">
                    {formatDate(url.CreatedAt)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={new Date(url.ExpiredAt) < new Date() ? "text-red-600 font-semibold" : "text-gray-500"}>
                      {formatDate(url.ExpiredAt)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => handleViewDetail(url.Id)} aria-label="Lihat detail" title="Lihat detail" className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition">
                        <Eye size={16} />
                      </button>
                      <button onClick={() => {setDeleteTarget({ id: url.Id, shortCode: url.ShortCode }); setShowConfirm(true);}} aria-label="Hapus" title="Hapus" className="p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {(!stats?.TopShortUrls || stats.TopShortUrls.length === 0) && (
                <tr>
                  <td colSpan={6} className="px-6 py-16 text-center text-gray-400">
                    <p className="text-base font-medium">Belum ada short URL.</p>
                    <p className="text-sm text-gray-400 mt-1">Buat URL pertama Anda menggunakan form di atas!</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <ConfirmDialog isOpen={showConfirm} title="Hapus short URL?" message={`Short URL "/${deleteTarget?.shortCode}" akan dihapus permanen dan tidak bisa dikembalikan.`} confirmText="Ya, Hapus" cancelText="Batal" variant="danger" onConfirmHandle={() => {   if (deleteTarget) handleDelete(deleteTarget.id);   setShowConfirm(false); }} onCancelHandle={() => setShowConfirm(false)}/>
        </div>
      </div>

      <button type="submit" form="create-url-form" disabled={isSubmitting} className="sm:hidden mt-6 w-full flex items-center justify-center gap-1.5 bg-blue-600 text-white text-sm font-semibold px-4 py-3 rounded-lg hover:bg-blue-700 shadow-md disabled:bg-blue-400"> <Plus size={18} />
        {isSubmitting ? "Memproses..." : "Buat URL Baru"}
      </button>

    
    </div>


);
}