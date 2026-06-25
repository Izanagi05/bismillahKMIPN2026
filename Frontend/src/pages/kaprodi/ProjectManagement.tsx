import { useState } from "react";
import {
  Plus, Eye, MessageSquare, Star, CheckCircle,
  Search, Filter, BookOpen, Edit2, Trash2,
  User, Users, Clock, ExternalLink
} from "lucide-react";
import { KaprodiSidebar } from "../../components/layout/KaprodiSidebar";

interface ProjectManagementProps {
  onNavigate: (page: string, data?: any) => void;
}

const SAMPLE_PROJECTS = [
  {
    id: 1,
    title: "AquaMonitor IoT",
    description: "Sistem monitoring kualitas air tambak berbasis IoT dan machine learning untuk prediksi kondisi air secara real-time.",
    category: "AgriTech",
    student: "Dian Pratama",
    supervisor: "Dr. Hendra W.",
    trl: 6,
    views: 2840,
    inquiries: 12,
    status: "published",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=120&h=80&fit=crop",
    docLink: "https://drive.google.com/example",
    demoUrl: "https://youtube.com/example",
    contactEmail: "elektronika@polban.ac.id",
    contactPhone: "+62 812-3456-7890",
    publishedAt: "15 Jan 2024",
  },
  {
    id: 2,
    title: "CropScan AI v2",
    description: "Deteksi penyakit tanaman padi menggunakan computer vision berbasis deep learning.",
    category: "AgriTech",
    student: "Siti Rahayu",
    supervisor: "Dr. Hendra W.",
    trl: 5,
    views: 1450,
    inquiries: 7,
    status: "published",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=120&h=80&fit=crop",
    docLink: "https://github.com/example",
    demoUrl: "",
    contactEmail: "elektronika@polban.ac.id",
    contactPhone: "+62 812-3456-7890",
    publishedAt: "20 Feb 2024",
  },
  {
    id: 3,
    title: "SmartGrid Monitor",
    description: "Sistem monitoring jaringan listrik pintar untuk deteksi gangguan dan optimasi distribusi energi.",
    category: "Energi Terbarukan",
    student: "Ahmad Fauzi",
    supervisor: "Dr. Hendra W.",
    trl: 4,
    views: 890,
    inquiries: 3,
    status: "published",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=120&h=80&fit=crop",
    docLink: "https://drive.google.com/example2",
    demoUrl: "",
    contactEmail: "elektronika@polban.ac.id",
    contactPhone: "+62 812-3456-7890",
    publishedAt: "5 Mar 2024",
  },
  {
    id: 4,
    title: "HydroponicsBot Auto",
    description: "Robot otomatis untuk pengelolaan sistem hidroponik dengan sensor nutrisi dan kontrol pH.",
    category: "AgriTech",
    student: "Nurul Hidayah",
    supervisor: "Dr. Hendra W.",
    trl: 3,
    views: 0,
    inquiries: 0,
    status: "draft",
    rating: 0,
    image: "https://images.unsplash.com/photo-1416169607655-0c2b3ce2e1cc?w=120&h=80&fit=crop",
    docLink: "",
    demoUrl: "",
    contactEmail: "elektronika@polban.ac.id",
    contactPhone: "+62 812-3456-7890",
    publishedAt: "",
  },
];

export function ProjectManagement({ onNavigate }: ProjectManagementProps) {
  const [projects, setProjects] = useState(SAMPLE_PROJECTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const filteredProjects = projects.filter((p) => {
    const matchSearch = !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.student.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = filterStatus === "all" || p.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const publishedCount = projects.filter((p) => p.status === "published").length;
  const draftCount = projects.filter((p) => p.status === "draft").length;

  const handleDelete = (id: number) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    setDeleteConfirm(null);
  };

  return (
    <div className="flex h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <KaprodiSidebar activePage="kaprodi-projects" onNavigate={onNavigate} />

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div>
              <h1 className="text-gray-900 font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "18px" }}>
                Manajemen Proyek
              </h1>
              <p className="text-gray-400 text-xs">Kelola dan publikasikan proyek inovasi mahasiswa</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate("kaprodi-project-form", { mode: "create" })}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-medium hover:bg-[#1a3278] transition-colors shadow-sm"
          >
            <Plus size={16} />
            Publikasikan Proyek
          </button>
        </header>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-5xl mx-auto">

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { label: "Total Proyek", value: projects.length, icon: <BookOpen size={18} />, color: "bg-blue-50 text-blue-600" },
                { label: "Dipublikasikan", value: publishedCount, icon: <CheckCircle size={18} />, color: "bg-green-50 text-green-600" },
                { label: "Draft", value: draftCount, icon: <Clock size={18} />, color: "bg-amber-50 text-amber-600" },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${s.color}`}>{s.icon}</div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{s.value}</div>
                    <div className="text-xs text-gray-500">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Filters */}
            <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-5 flex items-center gap-3">
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2 border border-gray-200 flex-1">
                <Search size={15} className="text-gray-400" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari proyek atau nama mahasiswa..."
                  className="bg-transparent outline-none text-sm text-gray-600 placeholder-gray-400 w-full"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter size={15} className="text-gray-400" />
                {["all", "published", "draft"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilterStatus(f)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filterStatus === f ? "bg-[#1E3A8A] text-white" : "text-gray-500 hover:bg-gray-100"}`}
                  >
                    {f === "all" ? "Semua" : f === "published" ? "Publik" : "Draft"}
                  </button>
                ))}
              </div>
            </div>

            {/* Project Table */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-700" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {filteredProjects.length} Proyek
                </span>
              </div>

              {filteredProjects.length === 0 ? (
                <div className="py-16 text-center">
                  <BookOpen size={36} className="text-gray-200 mx-auto mb-3" />
                  <p className="text-sm text-gray-400">Tidak ada proyek ditemukan</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {filteredProjects.map((proj) => (
                    <div key={proj.id} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50/50 transition-colors group">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="w-16 h-11 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-sm font-semibold text-gray-800 truncate">{proj.title}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${proj.status === "published" ? "bg-green-50 text-green-600" : "bg-amber-50 text-amber-600"}`}>
                            {proj.status === "published" ? "Publik" : "Draft"}
                          </span>
                        </div>
                        <div className="text-xs text-gray-400 truncate mb-1.5">{proj.description}</div>
                        <div className="flex items-center gap-3 text-[11px] text-gray-400">
                          <span className="flex items-center gap-1"><User size={10} /> {proj.student}</span>
                          <span className="flex items-center gap-1"><Users size={10} /> {proj.supervisor}</span>
                          <span className="px-1.5 py-0.5 rounded-md bg-blue-50 text-blue-600 font-medium">{proj.category}</span>
                          <span>TRL {proj.trl}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-[11px] text-gray-400 shrink-0">
                        {proj.status === "published" && (
                          <>
                            <span className="flex items-center gap-1"><Eye size={12} /> {proj.views.toLocaleString()}</span>
                            <span className="flex items-center gap-1"><MessageSquare size={12} /> {proj.inquiries}</span>
                            {proj.rating > 0 && <span className="flex items-center gap-1"><Star size={12} className="text-amber-400" /> {proj.rating}</span>}
                          </>
                        )}
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => onNavigate("kaprodi-project-form", { mode: "edit", project: proj })}
                            className="p-1.5 rounded-lg text-gray-400 hover:bg-blue-50 hover:text-[#2563EB] transition-colors"
                            title="Edit"
                          >
                            <Edit2 size={14} />
                          </button>
                          {proj.docLink && (
                            <a href={proj.docLink} target="_blank" rel="noreferrer"
                              className="p-1.5 rounded-lg text-gray-400 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                              title="Lihat Dokumentasi"
                            >
                              <ExternalLink size={14} />
                            </a>
                          )}
                          <button
                            onClick={() => setDeleteConfirm(proj.id)}
                            className="p-1.5 rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                            title="Hapus"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* ── Delete Confirm Modal ── */}
      {deleteConfirm !== null && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
              <Trash2 size={22} className="text-red-500" />
            </div>
            <h3 className="font-bold text-gray-900 mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Hapus Proyek?</h3>
            <p className="text-gray-500 text-sm mb-5">Tindakan ini tidak bisa dibatalkan. Proyek akan dihapus secara permanen.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50"
              >
                Batal
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
