import { useState, useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { 
  ArrowLeft, Link2, Copy, ExternalLink, MousePointerClick, 
  Users, Clock, Globe, Monitor, ChevronLeft, ChevronRight 
} from "lucide-react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from "recharts";
import useToast from "../hooks/useToast";
import type { AnalyticsData } from "../api/types";
import { ShortUrlAnalyticsAPI } from "../api/shortUrl";
import { getErrorMessage } from "../api/helpers";
import formatDate from "../components/utils/FormatDate";

const ITEMS_PER_PAGE = 10;

export default function DetailShortUrlPage() {
  const { shortCode } = useParams<{ shortCode: string }>();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [copied, setCopied] = useState(false);
  const [page, setPage] = useState(1);


  useEffect(() => {
    if (!shortCode) return;

    const loadAnalytics = async () => {
      try {
        const response = await ShortUrlAnalyticsAPI(shortCode);
        setAnalytics(response.data.data);
        console.log(response)
      } catch (error) {
        const errMessage = getErrorMessage(error);
        showToast(errMessage, "error");
      }
    };

    loadAnalytics();
  }, [shortCode, showToast]);

  const shortLink = `http://localhost:8080/r/${shortCode}`;
  const isExpired = analytics?.ExpiredAt ? new Date(analytics.ExpiredAt) < new Date() : false;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortLink);
      setCopied(true);
      showToast("Short URL berhasil disalin!", "success");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      showToast("Gagal menyalin teks", "error");
    }
  };

  const handleBack = () => {
    navigate("/dashboard")
    return 
  };

  const parseUserAgent = (ua: string) => {
    let browser = "Other";
    if (ua.includes("Firefox")) browser = "Firefox";
    else if (ua.includes("Edg")) browser = "Edge";
    else if (ua.includes("Chrome")) browser = "Chrome";
    else if (ua.includes("Safari")) browser = "Safari";

    const device = /Mobile|Android|iPhone/.test(ua) ? "Mobile" : "Desktop";
    return { browser, device };
  };

  const getRefererDomain = (referer: string | null) => {
    if (!referer || referer === "Direct") return "Direct / Tanpa Referrer";
    try {
      const hostname = new URL(referer).hostname.replace("www.", "");
      return hostname;
    } catch {
      return referer;
    }
  };

  const chartData = useMemo(() => {
    if (!analytics?.ClicksPerDay) return [];
    return analytics.ClicksPerDay.map((item) => ({
      date: item.Date,
      label: new Date(item.Date).toLocaleDateString("id-ID", { day: "numeric", month: "short" }),
      clicks: item.Count,
    }));
  }, [analytics]);

  const referrerBreakdown = useMemo(() => {
    if (!analytics?.TrafficSourceStats || !analytics?.TotalClicks) return [];
    return analytics.TrafficSourceStats.map((item) => ({
      domain: item.Source || "Unknown",
      count: item.Count,
    }));
  }, [analytics]);

  const browserBreakdown = useMemo(() => {
    if (!analytics?.BrowserStats || !analytics?.TotalClicks) return [];
    return analytics.BrowserStats.map((item) => ({
      browser: item.Browser || "Unknown",
      count: item.Count,
    }));
  }, [analytics]);

  const recentClicks = analytics?.RecentClicks ?? [];
  const totalPages = Math.ceil(recentClicks.length / ITEMS_PER_PAGE);
  const paginatedEvents = recentClicks.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <div className="w-full space-y-6 px-4 sm:px-6 lg:px-12 py-8">
      <button onClick={handleBack} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700">
        <ArrowLeft size={16} />
        Kembali ke Dashboard
      </button>

      {/* 1. Header info short URL */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Link2 size={18} className="text-blue-600 shrink-0" />
              <span className="font-mono font-semibold text-blue-600 text-lg truncate">
                /{shortCode}
              </span>
              <button
                onClick={handleCopy}
                aria-label="Copy short link"
                className="text-gray-400 hover:text-blue-600 transition"
              >
                <Copy size={16} />
              </button>
              {copied && <span className="text-xs text-green-600">Disalin!</span>}

              <span
                className={`ml-2 inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium border ${
                  isExpired
                    ? "border-gray-200 bg-gray-100 text-gray-500"
                    : "border-green-200 bg-green-50 text-green-700"
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isExpired ? "bg-gray-400" : "bg-green-500"}`} />
                {isExpired ? "Kedaluwarsa" : "Aktif"}
              </span>
            </div>

            <a
              href={analytics?.OriginalUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={analytics?.OriginalUrl}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 truncate"
            >
              <span className="truncate">{analytics?.OriginalUrl}</span>
              <ExternalLink size={12} className="shrink-0 opacity-60" />
            </a>
          </div>

          <div className="text-sm text-gray-500 shrink-0 space-y-1">
            <p>Dibuat: {analytics?.CreatedAt ? formatDate(analytics.CreatedAt) : "-"}</p>
            <p>
              Kedaluwarsa: {analytics?.ExpiredAt ? formatDate(analytics.ExpiredAt) : "Tidak ada"}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Kartu ringkasan statistik */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-sm font-medium text-gray-500">Total Klik</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">
              {analytics?.TotalClicks ?? 0}
            </h3>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <MousePointerClick size={24} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-sm font-medium text-gray-500">Pengunjung Unik</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">
              {analytics?.UniqueVisitors ?? 0}
            </h3>
          </div>
          <div className="p-3 bg-green-50 text-green-600 rounded-lg">
            <Users size={24} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-sm font-medium text-gray-500">Klik Terakhir</p>
            <h3 className="text-base font-semibold text-gray-900 mt-2">
              {analytics?.LastClick ? new Date(analytics.LastClick).toLocaleString("id-ID") : "Belum ada klik"}
            </h3>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
            <Clock size={24} />
          </div>
        </div>
      </div>

      {/* 3. Grafik klik per hari */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <h2 className="text-md font-semibold text-gray-900 mb-4">Statistik Klik</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ fill: "#f9fafb" }}
                contentStyle={{ fontSize: 13, borderRadius: 8, border: "1px solid #e5e7eb" }}
              />
              <Bar dataKey="clicks" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 4. Breakdown referrer */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Globe size={16} className="text-gray-500" />
            <h2 className="text-md font-semibold text-gray-900">Sumber Traffic</h2>
          </div>
          <div className="space-y-3">
            {referrerBreakdown.map((item) => {
              const total = analytics?.TotalClicks || 1;
              const percentage = Math.round((item.count / total) * 100);
              return (
                <div key={item.domain}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-700 truncate">{item.domain}</span>
                    <span className="text-gray-500 shrink-0 ml-2">
                      {item.count} ({percentage}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 5. Breakdown browser */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <Monitor size={16} className="text-gray-500" />
            <h2 className="text-md font-semibold text-gray-900">Browser</h2>
          </div>
          <div className="space-y-3 mt-4">
            {browserBreakdown.map((item) => {
              const total = analytics?.TotalClicks || 1;
              const percentage = Math.round((item.count / total) * 100);
              return (
                <div key={item.browser}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-700">{item.browser}</span>
                    <span className="text-gray-500">
                      {item.count} ({percentage}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 6. Tabel Click Logs */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-md font-semibold text-gray-900">Click Logs</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50/70 text-left text-gray-500">
                <th className="px-6 py-3 font-medium">Waktu</th>
                <th className="px-6 py-3 font-medium">IP Address</th>
                <th className="px-6 py-3 font-medium">Browser</th>
                <th className="px-6 py-3 font-medium">Referrer</th>
              </tr>
            </thead>
            <tbody>
              {paginatedEvents.map((event) => {
                const { browser, device } = parseUserAgent(event.UserAgent);
                return (
                  <tr key={event.Id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50">
                    <td className="px-6 py-3 text-gray-600 whitespace-nowrap">
                      {new Date(event.ClickedAt).toLocaleString("id-ID")}
                    </td>
                    <td className="px-6 py-3 text-gray-600 font-mono text-xs">
                      {event.IpAddress}
                    </td>
                    <td className="px-6 py-3 text-gray-600">
                      {browser} <span className="text-gray-400">· {device}</span>
                    </td>
                    <td className="px-6 py-3 text-gray-600 truncate max-w-[200px]">
                      {getRefererDomain(event.Referer)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-3 border-t border-gray-100">
            <p className="text-xs text-gray-500">
              Halaman {page} dari {totalPages}
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                aria-label="Halaman sebelumnya"
                className="p-1.5 rounded-md border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                aria-label="Halaman berikutnya"
                className="p-1.5 rounded-md border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}