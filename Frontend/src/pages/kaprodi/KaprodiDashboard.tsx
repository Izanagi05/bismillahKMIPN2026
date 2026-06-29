import { useState, useEffect } from "react";
import {
  LayoutDashboard, BookOpen, MessageSquare, Bell, Search,
  Plus, Eye, Clock, CheckCircle, MoreHorizontal, ChevronRight,
  Star, Tag, Edit, Trash2, Upload, Globe, ArrowUpRight,
  AlertCircle, Download, User, Mail, Phone, ExternalLink, GraduationCap
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { KaprodiSidebar } from "../../components/layout/KaprodiSidebar";
import apiClient from "../../services/api/client";
import { useAuth } from "../../hooks/useAuth";

interface KaprodiDashboardProps {
  onNavigate: (page: string, data?: any) => void;
}

const VISIT_DATA = [
  { day: "Sen", visits: 240 },
  { day: "Sel", visits: 390 },
  { day: "Rab", visits: 560 },
  { day: "Kam", visits: 340 },
  { day: "Jum", visits: 490 },
  { day: "Sab", visits: 280 },
  { day: "Min", visits: 230 },
];

const MY_PROJECTS = [
  {
    id: 1,
    title: "AquaMonitor IoT",
    student: "Dian Pratama",
    year: 2024,
    trl: 6,
    views: 2840,
    inquiries: 12,
    status: "published",
    category: "IoT",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=80&h=60&fit=crop",
  },
  {
    id: 2,
    title: "CropScan AI v2",
    student: "Siti Rahayu",
    year: 2024,
    trl: 5,
    views: 1450,
    inquiries: 7,
    status: "published",
    category: "AgriTech",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=80&h=60&fit=crop",
  },
  {
    id: 3,
    title: "SmartGrid Monitor",
    student: "Ahmad Fauzi",
    year: 2023,
    trl: 4,
    views: 890,
    inquiries: 3,
    status: "published",
    category: "Energi",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=80&h=60&fit=crop",
  },
  {
    id: 4,
    title: "HydroponicsBot Auto",
    student: "Nurul Hidayah",
    year: 2024,
    trl: 3,
    views: 0,
    inquiries: 0,
    status: "draft",
    category: "AgriTech",
    rating: 0,
    image: "https://images.unsplash.com/photo-1416169607655-0c2b3ce2e1cc?w=80&h=60&fit=crop",
  },
];

const INQUIRIES = [
  {
    id: 1,
    from: "PT. Agro Nusantara",
    contact: "Bpk. Hendra Kusuma",
    email: "hendra@agronusantara.co.id",
    phone: "+62 812-3456-7890",
    project: "AquaMonitor IoT",
    type: "Kolaborasi Produksi",
    message: "Kami tertarik untuk mengimplementasikan sistem ini di tambak kami yang memiliki 50 kolam. Apakah bisa disesuaikan untuk skala besar?",
    time: "1 jam lalu",
    status: "new",
  },
  {
    id: 2,
    from: "UD. Mitra Sejahtera",
    contact: "Ibu. Dewi Lestari",
    email: "dewi@mitrasejahtera.com",
    phone: "+62 821-9876-5432",
    project: "AquaMonitor IoT",
    type: "Pembelian Hak Cipta",
    message: "Perusahaan kami ingin membeli lisensi untuk mendistribusikan produk ini di wilayah Kalimantan.",
    time: "5 jam lalu",
    status: "new",
  },
  {
    id: 3,
    from: "Dinas Pertanian Jabar",
    contact: "Bpk. Susanto",
    email: "susanto@disperta.jabar.go.id",
    phone: "+62 897-1234-5678",
    project: "CropScan AI v2",
    type: "Pilot Project",
    message: "Kami ingin melaksanakan uji coba skala besar di 10 kecamatan pada musim tanam padi Juni 2024.",
    time: "1 hari lalu",
    status: "replied",
  },
];

import { authService } from "../../services/authService";

export function KaprodiDashboard({ onNavigate }: KaprodiDashboardProps) {
  
const { user } = useAuth(); 
  const [showAddProject, setShowAddProject] = useState(false);
  const [addSuccess, setAddSuccess] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState<any | null>(null);
  const [replyText, setReplyText] = useState("");
  
  const [allProjects, setAllProjects] = useState<any[]>([]);
  const [recentProjects, setRecentProjects] = useState<any[]>([]);
  const [inquiries, setInquiries] = useState<any[]>(INQUIRIES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient.get("/kaprodi/projects")
      .then(data => {
        const mapped = data.map((d: any) => ({
          id: d.project_id || d.id,
          title: d.judul,
          subtitle: d.subtitle,
          student: d.teamLeader || (d.members && d.members.length > 0 ? d.members[0].nama : "Mahasiswa"),
          year: new Date(d.created_at).getFullYear(),
          trl: 5,
          views: d.jumlah_dilihat || 0,
          inquiries: 0,
          status: d.is_published ? "published" : "draft",
          category: d.kategori?.nama || "Umum",
          rating: 0,
          image: d.thumbnail_url || "https://images.unsplash.com/photo-1518770660439-4636190af475?w=80&h=60&fit=crop",
          originalData: d
        }));
        
        mapped.sort((a: any, b: any) => b.id - a.id);
        
        setAllProjects(mapped);
        setRecentProjects(mapped.slice(0, 4));
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));

    fetch("http://localhost:8000/api/project-inquiries")
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          const mapped = data.data.map((d: any) => ({
            id: d.inquiry_id,
            from: d.instansi || "Individu / Umum",
            contact: d.nama_pengirim,
            email: d.email_pengirim,
            phone: d.nomor_telepon_pengirim,
            project: d.project ? d.project.judul : "Proyek Tidak Diketahui",
            type: "Kolaborasi / Minat Proyek",
            message: d.pesan,
            time: new Date(d.created_at).toLocaleDateString('id-ID'),
            status: d.status.toLowerCase() === "new" ? "new" : "read",
            originalData: d
          }));
          setInquiries(mapped);
        }
      })
      .catch(err => console.error(err));
  }, []);

  const handleOpenInquiry = async (inq: any) => {
    setSelectedInquiry(inq);
    
    if (inq.status === 'new') {
      setInquiries(prev => prev.map(i => i.id === inq.id ? { ...i, status: 'read' } : i));
      
      try {
        const payload = {
          project_id: inq.originalData.project_id,
          nama_pengirim: inq.originalData.nama_pengirim,
          email_pengirim: inq.originalData.email_pengirim,
          nomor_telepon_pengirim: inq.originalData.nomor_telepon_pengirim,
          instansi: inq.originalData.instansi,
          pesan: inq.originalData.pesan,
          status: "Read"
        };
        await fetch(`http://localhost:8000/api/project-inquiries/update/${inq.id}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      } catch (e) {
        console.error("Gagal update status", e);
      }
    }
  };

  const handleReply = () => {
    if (replyText.trim()) {
      setSelectedInquiry(null);
      setReplyText("");
    }
  };

  const handleAddProject = () => {
    setAddSuccess(true);
    setTimeout(() => {
      setShowAddProject(false);
      setAddSuccess(false);
    }, 2000);
  };

  const publishedCount = allProjects.filter((p) => p.status === "published").length;
  const totalViews = allProjects.reduce((s, p) => s + p.views, 0);
  const totalInquiries = inquiries.length;
  const newInquiries = inquiries.filter((i) => i.status === "new").length;

  return (
    <div className="flex h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <KaprodiSidebar activePage="kaprodi" onNavigate={onNavigate} badgeCount={newInquiries} />

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-3 py-2 border border-gray-200">
            <Search size={16} className="text-gray-400" />
            <input placeholder="Cari proyek..." className="bg-transparent outline-none text-sm text-gray-600 w-48 placeholder-gray-400" />
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 relative">
              <Bell size={18} />
              {newInquiries > 0 && <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />}
            </button>
            {/* <button
              onClick={() => setShowAddProject(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1E3A8A] text-white text-sm font-medium hover:bg-[#1a3278]"
            >
              <Plus size={15} />
              Publikasikan Proyek
            </button> */}
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-6">
              <h1 className="text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "22px", fontWeight: 700 }}>
                Dashboard Kaprodi
              </h1>
              <p className="text-gray-500 text-sm mt-0.5">Program Studi {user?.prodi_name || "Teknik Elektronika"} • {user?.politeknik_name || "Politeknik Negeri Bandung"}</p>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {[
                { label: "Proyek Dipublikasi", value: publishedCount.toString(), icon: <BookOpen size={18} />, color: "bg-blue-50 text-blue-600" },
                { label: "Total Views", value: totalViews.toLocaleString(), icon: <Eye size={18} />, color: "bg-teal-50 text-teal-600" },
                { label: "Inquiry Masuk", value: totalInquiries.toString(), icon: <MessageSquare size={18} />, color: "bg-purple-50 text-purple-600" },
                { label: "Inquiry Baru", value: newInquiries.toString(), icon: <Bell size={18} />, color: "bg-amber-50 text-amber-600" },
              ].map((kpi, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5">
                  <div className={`inline-flex p-2 rounded-xl ${kpi.color} mb-3`}>{kpi.icon}</div>
                  <div className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{kpi.value}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{kpi.label}</div>
                </div>
              ))}
            </div>

            {/* Traffic Chart */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Traffic Pengunjung Prodi (7 Hari)</h3>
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
                  <Area type="monotone" dataKey="visits" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#visitGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Projects */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Proyek Terbaru</h3>
                </div>
                <div className="space-y-3">
                  {loading ? (
                    <div className="text-center py-4 text-gray-500 text-sm">Memuat proyek...</div>
                  ) : recentProjects.length === 0 ? (
                    <div className="text-center py-4 text-gray-500 text-sm">Belum ada proyek terbaru.</div>
                  ) : recentProjects.map((proj) => (
                    <div
                      key={proj.id}
                      className="flex gap-3 p-3 rounded-xl border border-gray-100 hover:border-blue-100 hover:bg-blue-50/30 transition-all cursor-pointer group"
                      onClick={() => onNavigate("project-detail", proj)}
                    >
                      <img src={proj.image} alt={proj.title} className="w-14 h-10 rounded-lg object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-sm font-medium text-gray-800 group-hover:text-[#1E3A8A] truncate">{proj.title}</div>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${proj.status === "published" ? "bg-green-50 text-green-600" : "bg-gray-100 text-gray-500"
                            }`}>
                            {proj.status === "published" ? "Publik" : "Draft"}
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5 truncate">{proj.subtitle}</div>
                        <div className="text-xs text-gray-400 mt-0.5">Mhs: {proj.student} • {proj.year}</div>
                        <div className="flex items-center gap-3 mt-1.5 text-[10px] text-gray-400">
                          <span className="flex items-center gap-1"><Eye size={10} /> {proj.views.toLocaleString()}</span>
                          <span className="flex items-center gap-1"><MessageSquare size={10} /> {proj.inquiries}</span>
                          {proj.rating > 0 && <span className="flex items-center gap-1"><Star size={10} className="text-amber-400" /> {proj.rating}</span>}
                        </div>
                      </div>
                    </div>
                  ))}
                  {!loading && recentProjects.length > 0 && (
                    <button 
                      onClick={() => onNavigate("kaprodi-projects")}
                      className="w-full py-2.5 mt-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                      Lihat Semua Proyek
                    </button>
                  )}
                </div>
              </div>

              {/* Inquiries */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Inquiry Kolaborasi</h3>
                  {newInquiries > 0 && (
                    <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold">
                      {newInquiries} baru
                    </span>
                  )}
                </div>
                <div className="space-y-3 mt-4">
                  {loading ? (
                    <div className="text-center py-4 text-gray-500 text-sm">Memuat inquiry...</div>
                  ) : inquiries.length === 0 ? (
                    <div className="text-center py-4 text-gray-500 text-sm">Belum ada inquiry.</div>
                  ) : inquiries.slice(0, 3).map((inq) => (
                    <div
                      key={inq.id}
                      onClick={() => handleOpenInquiry(inq)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all hover:shadow-sm ${inq.status === "new" ? "border-blue-100 bg-blue-50/30" : "border-gray-100 hover:border-gray-200"
                        }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${inq.status === "new" ? "bg-blue-500 animate-pulse" : "bg-gray-300"}`} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <div className="text-sm font-medium text-gray-800">{inq.from}</div>
                            <div className="text-[10px] text-gray-400 flex items-center gap-1">
                              <Clock size={10} /> {inq.time}
                            </div>
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5">
                            <span className="font-medium text-[#2563EB]">{inq.type}</span> • {inq.project}
                          </div>
                          <div className="text-xs text-gray-500 mt-1 line-clamp-2">{inq.message}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Inquiry Detail Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between shrink-0">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Detail Inquiry</h3>
                  {selectedInquiry.status === "new" && (
                    <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold">Baru</span>
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-0.5">Proyek: {selectedInquiry.project}</p>
              </div>
              <button onClick={() => setSelectedInquiry(null)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">✕</button>
            </div>

            <div className="overflow-y-auto flex-1 p-5">
              {/* Contact Info */}
              <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 mb-4">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Informasi Pengirim</div>
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <User size={14} className="text-gray-400" />
                    <div>
                      <div className="text-xs text-gray-400">Kontak</div>
                      <div className="text-sm font-medium text-gray-800">{selectedInquiry.contact}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail size={14} className="text-gray-400" />
                    <div>
                      <div className="text-xs text-gray-400">Email</div>
                      <div className="text-sm text-[#2563EB]">{selectedInquiry.email}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone size={14} className="text-gray-400" />
                    <div>
                      <div className="text-xs text-gray-400">WhatsApp</div>
                      <div className="text-sm text-gray-700">{selectedInquiry.phone}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="mb-4">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Pesan</div>
                <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 text-sm text-gray-700 leading-relaxed">
                  {selectedInquiry.message}
                </div>
              </div>

              {/* Type badge */}
              <div className="flex items-center gap-2 mb-4">
                <Tag size={14} className="text-gray-400" />
                <span className="px-2.5 py-1 rounded-full bg-purple-50 text-purple-600 text-xs font-semibold">
                  {selectedInquiry.type}
                </span>
              </div>

              {/* Reply */}
              <div>
                <div className="text-xs font-semibold text-gray-700 mb-2">Balas Pesan</div>
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] resize-none"
                  placeholder="Tulis balasan Anda..."
                />
              </div>
            </div>

            <div className="p-5 border-t border-gray-100 flex gap-3 shrink-0">
              <button onClick={() => setSelectedInquiry(null)} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
                Tutup
              </button>
              <button
                onClick={handleReply}
                disabled={!replyText.trim()}
                className="flex-1 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#1a3278] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Kirim Balasan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Project Modal */}
      {showAddProject && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg">
            {addSuccess ? (
              <div className="p-10 text-center">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-green-500" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Proyek Dipublikasikan!</h3>
                <p className="text-gray-500 text-sm">Proyek berhasil ditambahkan dan akan segera terlihat di platform.</p>
              </div>
            ) : (
              <>
                <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Publikasikan Proyek</h3>
                  <button onClick={() => setShowAddProject(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">✕</button>
                </div>
                <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Judul Proyek *</label>
                    <input className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB]" placeholder="Nama proyek inovasi" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Deskripsi *</label>
                    <textarea rows={3} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] resize-none" placeholder="Jelaskan inovasi secara singkat..." />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Kategori *</label>
                      <select className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] bg-white">
                        <option>AgriTech</option>
                        <option>Teknologi & IT</option>
                        <option>Manufaktur</option>
                        <option>Kesehatan</option>
                        <option>Energi Terbarukan</option>
                        <option>Lingkungan</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">TRL Saat Ini *</label>
                      <select className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] bg-white">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                          <option key={n} value={n}>TRL {n}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nama Mahasiswa *</label>
                      <input className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB]" placeholder="Nama lengkap mahasiswa" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nama Dosen Pembimbing *</label>
                      <input className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB]" placeholder="Nama dosen pembimbing" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Foto/Video Demo *</label>
                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:border-[#2563EB]/50 transition-colors cursor-pointer mb-2">
                      <Upload size={20} className="text-gray-300 mx-auto mb-1.5" />
                      <div className="text-xs text-gray-500">Upload file foto/video demo</div>
                      <div className="text-[10px] text-gray-400">PNG, JPG, MP4 • Max 50MB</div>
                    </div>
                    <input className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB]" placeholder="Atau masukkan URL link demo (YouTube/Drive)" />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Link Dokumentasi *</label>
                    <input className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB]" placeholder="Google Drive, GitHub, dll." />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email Kontak Resmi *</label>
                      <input type="email" className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB]" placeholder="email@kampus.ac.id" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Telepon Kontak Resmi *</label>
                      <input className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB]" placeholder="+62 8xx-xxxx-xxxx" />
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button onClick={() => setShowAddProject(false)} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
                      Batal
                    </button>
                    <button onClick={handleAddProject} className="flex-1 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#1a3278]">
                      Publikasikan
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
