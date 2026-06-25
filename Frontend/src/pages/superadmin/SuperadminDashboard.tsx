import { useState } from "react";
import {
  BookOpen, Building2, MessageSquare, Award, Bell, Search,
  Globe, Download, ArrowUpRight, ArrowDownRight, Clock, AlertCircle, FileText, CheckCircle, MoreHorizontal
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { SuperadminSidebar } from "../../components/layout/SuperadminSidebar";

interface SuperadminDashboardProps {
  onNavigate: (page: string) => void;
}

const VISIT_DATA = [
  { day: "Sen", visits: 1240, innovations: 45 },
  { day: "Sel", visits: 1890, innovations: 62 },
  { day: "Rab", visits: 1560, innovations: 51 },
  { day: "Kam", visits: 2340, innovations: 78 },
  { day: "Jum", visits: 2890, innovations: 94 },
  { day: "Sab", visits: 1680, innovations: 55 },
  { day: "Min", visits: 1230, innovations: 38 },
];

const CATEGORY_DATA = [
  { name: "Teknologi & IT", value: 312, color: "#2563EB" },
  { name: "AgriTech", value: 187, color: "#14B8A6" },
  { name: "Manufaktur", value: 234, color: "#F59E0B" },
  { name: "Kesehatan", value: 145, color: "#EF4444" },
  { name: "Lainnya", value: 475, color: "#8B5CF6" },
];

const RECENT_ACTIVITIES = [
  { type: "new_project", text: "Proyek baru ditambahkan: PineaPeel Pro v2.1", time: "5 menit lalu", icon: <BookOpen size={14} />, color: "text-blue-600 bg-blue-50" },
  { type: "inquiry", text: "Inquiry kolaborasi baru dari PT. Agro Nusantara", time: "23 menit lalu", icon: <MessageSquare size={14} />, color: "text-teal-600 bg-teal-50" },
  { type: "campus", text: "Politeknik Negeri Kupang bergabung sebagai anggota baru", time: "1 jam lalu", icon: <Building2 size={14} />, color: "text-purple-600 bg-purple-50" },
  { type: "alert", text: "Konten menunggu moderasi: 12 proyek baru", time: "2 jam lalu", icon: <AlertCircle size={14} />, color: "text-amber-600 bg-amber-50" },
  { type: "news", text: "Artikel berhasil dipublikasikan: 'Top 10 Inovasi...'", time: "3 jam lalu", icon: <FileText size={14} />, color: "text-green-600 bg-green-50" },
];

const PENDING_PROJECTS = [
  { title: "BatikScan Heritage", campus: "Polseni Yogyakarta", prodi: "Desain Produk", submitted: "2024-01-15", status: "pending" },
  { title: "FloodSense EWS", campus: "Politeknik Negeri Jakarta", prodi: "Teknik Sipil", submitted: "2024-01-14", status: "pending" },
  { title: "CompostBot Auto", campus: "Polinema", prodi: "Mekatronika", submitted: "2024-01-14", status: "review" },
  { title: "MedBot Assistant", campus: "Poltekkes Jakarta", prodi: "Keperawatan", submitted: "2024-01-13", status: "pending" },
];

export function SuperadminDashboard({ onNavigate }: SuperadminDashboardProps) {
  const [sidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Extracted Sidebar */}
      <SuperadminSidebar activePage="superadmin" onNavigate={onNavigate} sidebarCollapsed={sidebarCollapsed} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-3 py-2 border border-gray-200">
              <Search size={16} className="text-gray-400" />
              <input placeholder="Cari proyek, kampus, pengguna..." className="bg-transparent outline-none text-sm text-gray-600 w-56 placeholder-gray-400" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 relative">
              <Bell size={18} />
              <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
            </button>
            {/* <button
              onClick={() => onNavigate("landing")}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-gray-600 hover:bg-gray-100 border border-gray-200"
            >
              <Globe size={14} />
              <span className="hidden sm:block">Lihat Publik</span>
            </button> */}
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "22px", fontWeight: 700 }}>
                  National Analytics Dashboard
                </h1>
                <p className="text-gray-500 text-sm mt-0.5">Tinjauan data nasional Vokasi Indonesia • Rabu, 24 Juni 2026</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1E3A8A] text-white text-sm font-medium hover:bg-[#1a3278]">
                <Download size={14} />
                Export Report
              </button>
            </div>

            {/* National KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {[
                { label: "Politeknik Aktif", value: "142", change: "+8", up: true, icon: <Building2 size={20} />, color: "teal" },
                { label: "Program Studi", value: "1,248", change: "+32", up: true, icon: <Award size={20} />, color: "amber" },
                { label: "Proyek Terpublikasi", value: "3,847", change: "+124", up: true, icon: <BookOpen size={20} />, color: "blue" },
                { label: "Inquiry Publik", value: "284", change: "+43", up: true, icon: <MessageSquare size={20} />, color: "purple" },
              ].map((kpi, i) => {
                const colors: Record<string, string> = {
                  blue: "bg-blue-50 text-blue-600",
                  teal: "bg-teal-50 text-teal-600",
                  purple: "bg-purple-50 text-purple-600",
                  amber: "bg-amber-50 text-amber-600",
                };
                return (
                  <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-2.5 rounded-xl ${colors[kpi.color]}`}>{kpi.icon}</div>
                      <div className={`flex items-center gap-1 text-xs font-semibold ${kpi.up ? "text-green-600" : "text-red-500"}`}>
                        {kpi.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                        {kpi.change}
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{kpi.value}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{kpi.label}</div>
                  </div>
                );
              })}
            </div>

            <div className="grid lg:grid-cols-3 gap-6 mb-6">
              {/* Traffic Chart */}
              <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-semibold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Traffic Pengunjung Nasional (7 Hari)</h3>
                  <div className="flex gap-2">
                    {["7D", "30D", "90D"].map((p) => (
                      <button key={p} className={`px-3 py-1 rounded-lg text-xs font-medium ${p === "7D" ? "bg-[#1E3A8A] text-white" : "text-gray-500 hover:bg-gray-100"}`}>
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={VISIT_DATA}>
                    <defs>
                      <linearGradient id="visitGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #E5E7EB", fontSize: "12px" }} />
                    <Area type="monotone" dataKey="visits" stroke="#2563EB" strokeWidth={2} fill="url(#visitGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Category Pie */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <h3 className="font-semibold text-gray-900 mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Distribusi Proyek</h3>
                <ResponsiveContainer width="100%" height={150}>
                  <PieChart>
                    <Pie data={CATEGORY_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value">
                      {CATEGORY_DATA.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: "12px", fontSize: "11px" }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2 mt-3">
                  {CATEGORY_DATA.map((cat) => (
                    <div key={cat.name} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: cat.color }} />
                        <span className="text-gray-600">{cat.name}</span>
                      </div>
                      <span className="font-semibold text-gray-800">{cat.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <h3 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Aktivitas Nasional Terbaru</h3>
                <div className="space-y-3">
                  {RECENT_ACTIVITIES.map((act, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <div className={`p-1.5 rounded-lg ${act.color} shrink-0`}>{act.icon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs text-gray-700 leading-relaxed">{act.text}</div>
                        <div className="text-[10px] text-gray-400 mt-0.5 flex items-center gap-1">
                          <Clock size={10} />
                          {act.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pending Moderation */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Moderasi Proyek Masuk</h3>
                  <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-600 text-xs font-semibold">
                    {PENDING_PROJECTS.filter((p) => p.status === "pending").length} pending
                  </span>
                </div>
                <div className="space-y-2">
                  {PENDING_PROJECTS.map((proj, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                      <div className={`w-2 h-2 rounded-full shrink-0 ${proj.status === "pending" ? "bg-amber-400" : "bg-blue-400"}`} />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium text-gray-800 truncate">{proj.title}</div>
                        <div className="text-[10px] text-gray-400">{proj.campus}</div>
                      </div>
                      <div className="flex gap-1 shrink-0">
                        <button className="p-1 rounded-lg bg-green-100 text-green-600 hover:bg-green-200">
                          <CheckCircle size={12} />
                        </button>
                        <button className="p-1 rounded-lg bg-gray-100 text-gray-500 hover:bg-gray-200">
                          <MoreHorizontal size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-3 py-2 rounded-xl border border-dashed border-gray-200 text-xs text-gray-500 hover:border-[#2563EB] hover:text-[#2563EB] transition-colors">
                  Lihat Semua (12)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
