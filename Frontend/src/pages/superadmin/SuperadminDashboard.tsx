import { useState, useEffect } from "react";
import {
  BookOpen, Building2, MessageSquare, Award, Bell, Search,
  Globe, Download, ArrowUpRight, ArrowDownRight, Clock, AlertCircle, FileText, CheckCircle, MoreHorizontal, Loader2
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { SuperadminSidebar } from "../../components/layout/SuperadminSidebar";
import apiClient from "../../services/api/client";

interface SuperadminDashboardProps {
  onNavigate: (page: string) => void;
}



export function SuperadminDashboard({ onNavigate }: SuperadminDashboardProps) {
  const [sidebarCollapsed] = useState(false);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient.get('/dashboard/superadmin')
      .then((res: any) => setData(res))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen bg-gray-50">
        <SuperadminSidebar activePage="superadmin" onNavigate={onNavigate} sidebarCollapsed={sidebarCollapsed} />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 size={32} className="animate-spin text-[#1E3A8A]" />
        </div>
      </div>
    );
  }

  const kpi = data?.kpi || { politeknik_aktif: 0, program_studi: 0, total_inovasi: 0, kunjungan: 0 };
  const visitData = data?.visitData || [];
  const categoryData = data?.categoryData || [];
  const pendingProjects = data?.pendingProjects || [];
  const recentActivities = data?.recentActivities || [];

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

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {[
                { label: "Politeknik Aktif", value: kpi.politeknik_aktif, change: "+8", up: true, icon: <Building2 size={20} />, color: "teal" },
                { label: "Program Studi", value: kpi.program_studi, change: "+32", up: true, icon: <Award size={20} />, color: "amber" },
                { label: "Total Inovasi", value: kpi.total_inovasi, change: "+156", up: true, icon: <BookOpen size={20} />, color: "blue" },
                { label: "Kunjungan Platform", value: kpi.kunjungan.toLocaleString(), change: "+24%", up: true, icon: <Globe size={20} />, color: "purple" },
              ].map((k, i) => {
                const colors: Record<string, string> = {
                  blue: "bg-blue-50 text-blue-600",
                  teal: "bg-teal-50 text-teal-600",
                  purple: "bg-purple-50 text-purple-600",
                  amber: "bg-amber-50 text-amber-600",
                };
                return (
                  <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-2.5 rounded-xl ${colors[k.color]}`}>{k.icon}</div>
                      <div className={`flex items-center gap-1 text-xs font-semibold ${k.up ? "text-green-600" : "text-red-500"}`}>
                        {k.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                        {k.change}
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{k.value}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{k.label}</div>
                  </div>
                );
              })}
            </div>

            <div className="grid lg:grid-cols-3 gap-6 mb-6">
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
                  <AreaChart data={visitData}>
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

              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <h3 className="font-semibold text-gray-900 mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Distribusi Proyek</h3>
                <ResponsiveContainer width="100%" height={150}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {categoryData.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  {categoryData.map((cat: any) => (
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
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-semibold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Aktivitas Terbaru</h3>
                  <button className="text-xs text-[#2563EB] hover:underline">Lihat Semua</button>
                </div>
                <div className="space-y-4">
                  {recentActivities.map((act: any, i: number) => (
                    <div key={i} className="flex gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${act.color}`}>
                        <BookOpen size={14} />
                      </div>
                      <div>
                        <div className="text-sm text-gray-800">{act.text}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{act.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Moderasi Proyek Masuk</h3>
                  <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-600 text-xs font-semibold">
                    {pendingProjects.filter((p: any) => p.status === "pending").length} pending
                  </span>
                </div>
                <div className="space-y-3">
                  {pendingProjects.map((proj: any, i: number) => (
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
