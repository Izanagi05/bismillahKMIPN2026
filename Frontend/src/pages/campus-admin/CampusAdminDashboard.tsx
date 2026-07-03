import { useState, useEffect } from "react";
import {
  LayoutDashboard, Users, BookOpen, Settings, Bell, Search,
  Building2, GraduationCap, MessageSquare, TrendingUp, Plus,
  Eye, ChevronRight, Clock, CheckCircle, AlertCircle, MoreHorizontal,
  Filter, ArrowUpRight, Mail, Phone, Globe, LogOut, Loader2
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { CampusAdminSidebar } from "../../components/layout/CampusAdminSidebar";
import apiClient from "../../services/api/client";
import { authService } from "../../services/authService";

interface CampusAdminDashboardProps {
  onNavigate: (page: string) => void;
}

const MONTHLY_DATA = [
  { month: "Aug", projects: 8, inquiries: 12 },
  { month: "Sep", projects: 12, inquiries: 18 },
  { month: "Okt", projects: 15, inquiries: 24 },
  { month: "Nov", projects: 22, inquiries: 31 },
  { month: "Des", projects: 18, inquiries: 28 },
  { month: "Jan", projects: 25, inquiries: 42 },
];

const STUDY_PROGRAMS = [
  { name: "Teknik Elektronika", kaprodi: "Dr. Hendra Wijaya", projects: 45, inquiries: 23, status: "active" },
  { name: "Teknik Informatika", kaprodi: "Ir. Sari Dewi, M.T.", projects: 38, inquiries: 31, status: "active" },
  { name: "Teknik Mesin", kaprodi: "Prof. Bambang S.", projects: 29, inquiries: 15, status: "active" },
  { name: "Akuntansi", kaprodi: "Dr. Maria Santi", projects: 12, inquiries: 8, status: "inactive" },
  { name: "Teknik Sipil", kaprodi: "Ir. Ahmad Fauzi", projects: 21, inquiries: 19, status: "active" },
];

const TOP_PROJECTS = [
  { rank: 1, title: "AquaMonitor IoT", program: "Teknik Elektronika", views: 12500, inquiries: 45 },
  { rank: 2, title: "CropScan AI v2", program: "Teknik Informatika", views: 9800, inquiries: 32 },
  { rank: 3, title: "SmartWaste Sorter", program: "Teknik Mesin", views: 7400, inquiries: 28 },
  { rank: 4, title: "Sistem Antrian Cerdas", program: "Teknik Informatika", views: 5600, inquiries: 15 },
  { rank: 5, title: "Material Komposit Ramah Lingkungan", program: "Teknik Sipil", views: 4200, inquiries: 10 },
];

export function CampusAdminDashboard({ onNavigate }: CampusAdminDashboardProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const user = authService.getCurrentUser();

  useEffect(() => {
    apiClient.get('/dashboard/campus')
      .then(data => setStats(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <CampusAdminSidebar activePage="campus-admin" onNavigate={onNavigate} />

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-3 py-2 border border-gray-200">
            <Search size={16} className="text-gray-400" />
            <input placeholder="Cari program studi, proyek..." className="bg-transparent outline-none text-sm text-gray-600 w-52 placeholder-gray-400" />
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 relative">
              <Bell size={18} />
              <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
            </button>
            {/* <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1E3A8A] text-white text-sm font-medium hover:bg-[#1a3278]"
            >
              <Plus size={15} />
              Tambah Prodi
            </button> */}
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "22px", fontWeight: 700 }}>
                Dashboard Kampus Admin
              </h1>
              <p className="text-gray-500 text-sm mt-0.5">
                {user?.nama || 'Admin'} • {user?.politeknik_name || 'Politeknik'} • {stats?.total_prodi || 0} Program Studi Aktif
              </p>
            </div>

            {/* KPIs */}
            {loading ? (
              <div className="py-10 flex justify-center text-gray-400">
                <Loader2 size={24} className="animate-spin" />
              </div>
            ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {[
                { label: "Total Proyek", value: stats?.total_project || 0, icon: <BookOpen size={18} />, color: "blue" },
                { label: "Program Studi", value: stats?.total_prodi || 0, icon: <GraduationCap size={18} />, color: "teal" },
                { label: "Inquiry Masuk", value: stats?.recent_inquiries || 0, icon: <MessageSquare size={18} />, color: "purple" },
                { label: "Total Views", value: stats?.total_views || 0, icon: <Eye size={18} />, color: "amber" },
              ].map((kpi, i) => {
                const colorMap: Record<string, string> = {
                  blue: "bg-blue-50 text-blue-600",
                  teal: "bg-teal-50 text-teal-600",
                  purple: "bg-purple-50 text-purple-600",
                  amber: "bg-amber-50 text-amber-600",
                };
                return (
                  <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className={`p-2 rounded-xl ${colorMap[kpi.color]}`}>{kpi.icon}</div>
                    </div>
                    <div className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{kpi.value}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{kpi.label}</div>
                  </div>
                );
              })}
            </div>
            )}

            <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Proyek & Inquiry (6 Bulan)</h3>
                <div className="flex gap-2">
                  {["6M", "1Y", "ALL"].map((p) => (
                    <button key={p} className={`px-3 py-1 rounded-lg text-xs font-medium ${p === "6M" ? "bg-[#1E3A8A] text-white" : "text-gray-500 hover:bg-gray-100"}`}>
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={MONTHLY_DATA}>
                  <defs>
                    <linearGradient id="projGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="inqGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#14B8A6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #E5E7EB", fontSize: "12px" }} />
                  <Area type="monotone" dataKey="projects" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#projGrad)" name="Proyek" />
                  <Area type="monotone" dataKey="inquiries" stroke="#14B8A6" strokeWidth={3} fillOpacity={1} fill="url(#inqGrad)" name="Inquiry" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-6">
              <h3 className="font-semibold text-gray-900 mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Top 5 Proyek dengan Minat Tertinggi</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      {["Peringkat", "Judul Proyek", "Program Studi", "Total Views", "Total Inquiries"].map((h) => (
                        <th key={h} className="text-left py-2 px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {TOP_PROJECTS.map((proj) => (
                      <tr key={proj.rank} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-3">
                          <div className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-bold">{proj.rank}</div>
                        </td>
                        <td className="py-3 px-3">
                          <div className="text-sm font-semibold text-gray-800">{proj.title}</div>
                        </td>
                        <td className="py-3 px-3">
                          <div className="text-sm text-gray-600">{proj.program}</div>
                        </td>
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-1.5">
                            <Eye size={14} className="text-amber-400" />
                            <span className="text-sm font-semibold text-gray-800">{proj.views.toLocaleString()}</span>
                          </div>
                        </td>
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-1.5">
                            <MessageSquare size={14} className="text-teal-400" />
                            <span className="text-sm font-semibold text-gray-800">{proj.inquiries}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Prodi Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Tambah Program Studi</h3>
              <button onClick={() => setShowAddModal(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">✕</button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nama Program Studi *</label>
                <input className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB]" placeholder="Teknik Elektronika" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nama Kaprodi *</label>
                <input className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB]" placeholder="Dr. Nama Lengkap" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email Kaprodi *</label>
                <input type="email" className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB]" placeholder="kaprodi@kampus.ac.id" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Jenjang</label>
                <select className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] bg-white">
                  <option>D-III</option>
                  <option>D-IV</option>
                  <option>Sarjana Terapan</option>
                  <option>Magister Terapan</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowAddModal(false)} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
                  Batal
                </button>
                <button onClick={() => setShowAddModal(false)} className="flex-1 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#1a3278]">
                  Tambahkan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
