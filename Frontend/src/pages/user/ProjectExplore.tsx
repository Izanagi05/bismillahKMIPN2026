import { useState, useEffect } from "react";
import {
  Search, Filter, Star, ChevronDown, X, Sparkles, ArrowRight,
  Grid3x3, List, TrendingUp, SlidersHorizontal, BookOpen, Zap,
  Globe, Users, Award, ExternalLink, MessageSquare
} from "lucide-react";

interface ProjectExploreProps {
  onNavigate: (page: string, data?: any) => void;
  initialQuery?: string;
  initialCategory?: string;
}

const ALL_PROJECTS = [
  { id: 1, title: "AquaMonitor IoT", desc: "Sistem monitoring kualitas air tambak berbasis IoT dan machine learning untuk prediksi kondisi air secara real-time.", category: "Teknologi Pertanian", campus: "Politeknik Negeri Bandung", prodi: "Teknik Elektronika", trl: 6, tags: ["IoT", "ML", "Akuakultur"], image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=250&fit=crop", rating: 4.9, views: 2840 },
  { id: 2, title: "UMKMDigital Suite", desc: "Platform manajemen terpadu untuk UMKM mencakup POS, inventori, laporan keuangan, dan marketplace terintegrasi.", category: "Teknologi Bisnis", campus: "Politeknik Elektronika Negeri Surabaya", prodi: "Teknik Informatika", trl: 7, tags: ["Web App", "Mobile", "UMKM"], image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop", rating: 4.8, views: 3210 },
  { id: 3, title: "CropScan AI", desc: "Deteksi dini penyakit tanaman padi menggunakan computer vision dan deep learning dengan akurasi 94.7%.", category: "AgriTech", campus: "Politeknik Pertanian Negeri Samarinda", prodi: "Teknologi Hasil Pertanian", trl: 5, tags: ["AI", "Computer Vision", "Pertanian"], image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&h=250&fit=crop", rating: 4.7, views: 1920 },
  { id: 4, title: "SmartWaste Sorter", desc: "Robot pemilah sampah otomatis berbasis conveyor dengan klasifikasi sampah menggunakan YOLO v8.", category: "Lingkungan", campus: "Politeknik Manufaktur Negeri Bandung", prodi: "Teknik Mekatronika", trl: 5, tags: ["Robotik", "AI", "Lingkungan"], image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop", rating: 4.6, views: 1650 },
  { id: 5, title: "MediCheck Pro", desc: "Sistem triase digital berbasis AI untuk puskesmas dan klinik dengan rekam medis terintegrasi BPJS.", category: "Kesehatan", campus: "Politeknik Kesehatan Kemenkes Jakarta", prodi: "Rekam Medis", trl: 6, tags: ["HealthTech", "AI", "BPJS"], image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=250&fit=crop", rating: 4.8, views: 2100 },
  { id: 6, title: "EnerSolar MPPT", desc: "Kontroler MPPT adaptif untuk panel surya dengan efisiensi konversi 98.2% menggunakan algoritma P&O.", category: "Energi Terbarukan", campus: "Politeknik Negeri Semarang", prodi: "Teknik Elektro", trl: 6, tags: ["Energi", "Elektronika", "MPPT"], image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=250&fit=crop", rating: 4.7, views: 1780 },
  { id: 7, title: "PineaPeel Pro", desc: "Mesin pengupas nanas otomatis berkapasitas 200kg/jam dengan sistem sortir kecepatan berbasis sensor.", category: "Manufaktur", campus: "Politeknik Negeri Lampung", prodi: "Teknik Mesin", trl: 6, tags: ["Mesin", "Otomasi", "Agroindustri"], image: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&h=250&fit=crop", rating: 4.5, views: 1430 },
  { id: 8, title: "FloodSense Early Warning", desc: "Sistem peringatan dini banjir berbasis sensor tinggi muka air terintegrasi dengan notifikasi SMS dan dashboard real-time.", category: "Lingkungan", campus: "Politeknik Negeri Jakarta", prodi: "Teknik Sipil", trl: 5, tags: ["IoT", "Bencana", "Monitoring"], image: "https://images.unsplash.com/photo-1547683905-f686c993aae5?w=400&h=250&fit=crop", rating: 4.4, views: 1120 },
  { id: 9, title: "BatikScan Heritage", desc: "Aplikasi pengenalan motif batik nusantara berbasis AI dengan database 500+ motif dan panduan pembuatan digital.", category: "Teknologi Budaya", campus: "Politeknik Seni Yogyakarta", prodi: "Desain Produk", trl: 4, tags: ["AI", "Budaya", "Computer Vision"], image: "https://images.unsplash.com/photo-1513001900722-370f803f498d?w=400&h=250&fit=crop", rating: 4.3, views: 890 },
  { id: 10, title: "FishNet IoT Tracker", desc: "Sistem pelacak armada kapal nelayan berbasis GPS dan LoRa dengan dashboard monitoring cuaca dan zona penangkapan.", category: "Teknologi Pertanian", campus: "Politeknik Kelautan dan Perikanan Sorong", prodi: "Teknologi Penangkapan Ikan", trl: 5, tags: ["GPS", "LoRa", "Nelayan"], image: "https://images.unsplash.com/photo-1504198458649-3128b932f49e?w=400&h=250&fit=crop", rating: 4.6, views: 1560 },
  { id: 11, title: "EduTrack LMS Vokasi", desc: "Learning Management System khusus vokasi dengan fitur project-based learning, lab virtual, dan sertifikat digital.", category: "Teknologi Bisnis", campus: "Politeknik Harapan Bersama Tegal", prodi: "Manajemen Informatika", trl: 7, tags: ["EdTech", "LMS", "Sertifikasi"], image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400&h=250&fit=crop", rating: 4.7, views: 2340 },
  { id: 12, title: "CompostBot Otomatis", desc: "Robot pengolah kompos otomatis dengan monitoring suhu dan kelembaban serta kontrol aerasi berbasis mikrokontroler.", category: "Lingkungan", campus: "Politeknik Negeri Malang", prodi: "Teknik Mekatronika", trl: 4, tags: ["Robotik", "Lingkungan", "Pertanian"], image: "https://images.unsplash.com/photo-1416169607655-0c2b3ce2e1cc?w=400&h=250&fit=crop", rating: 4.2, views: 760 },
];

const CAMPUSES = ["Semua", "Politeknik Negeri Bandung", "Politeknik Elektronika Negeri Surabaya", "Politeknik Negeri Jakarta", "Politeknik Negeri Semarang", "Politeknik Negeri Malang"];
const CATEGORIES_FILTER = ["Semua", "AgriTech", "Teknologi Bisnis", "Manufaktur", "Kesehatan", "Lingkungan", "Energi Terbarukan", "Teknologi Pertanian", "Teknologi Budaya"];
const TRL_OPTIONS = ["Semua", "TRL 1-3", "TRL 4-6", "TRL 7-9"];

const AI_SUGGESTIONS = [
  { query: "mesin pertanian otomatis", matches: 14 },
  { query: "aplikasi digital UMKM", matches: 23 },
  { query: "sistem monitoring IoT", matches: 31 },
  { query: "pengolahan limbah", matches: 18 },
  { query: "kesehatan digital", matches: 19 },
];

export function ProjectExplore({ onNavigate, initialQuery = "", initialCategory = "" }: ProjectExploreProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || "Semua");
  const [selectedCampus, setSelectedCampus] = useState("Semua");
  const [selectedTRL, setSelectedTRL] = useState("Semua");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("relevance");
  const [sortOpen, setSortOpen] = useState(false);
  const [aiMode, setAiMode] = useState(!!initialQuery);
  const [aiQuery, setAiQuery] = useState(initialQuery);
  const [isSearching, setIsSearching] = useState(false);
  const [showAiPanel, setShowAiPanel] = useState(!!initialQuery);

  const filteredProjects = ALL_PROJECTS.filter((p) => {
    const qMatch = !searchQuery || p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.desc.toLowerCase().includes(searchQuery.toLowerCase()) || p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const catMatch = selectedCategory === "Semua" || p.category === selectedCategory;
    const campusMatch = selectedCampus === "Semua" || p.campus === selectedCampus;
    const trlMatch = selectedTRL === "Semua" || (selectedTRL === "TRL 1-3" && p.trl <= 3) || (selectedTRL === "TRL 4-6" && p.trl >= 4 && p.trl <= 6) || (selectedTRL === "TRL 7-9" && p.trl >= 7);
    return qMatch && catMatch && campusMatch && trlMatch;
  });

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "views") return b.views - a.views;
    if (sortBy === "trl") return b.trl - a.trl;
    return 0;
  });

  const handleAiSearch = () => {
    if (!aiQuery.trim()) return;
    setIsSearching(true);
    setShowAiPanel(true);
    setTimeout(() => {
      setSearchQuery(aiQuery);
      setIsSearching(false);
      setAiMode(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Header */}
      <div className="bg-gradient-to-br from-[#1E3A8A] to-[#1e40af] pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1
              className="text-white mb-2"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 700 }}
            >
              Eksplorasi Inovasi Vokasi
            </h1>
            <p className="text-blue-200 text-sm">
              {ALL_PROJECTS.length} inovasi tersedia dari 142 politeknik se-Indonesia
            </p>
          </div>

          {/* AI Search Bar */}
          <div className="max-w-3xl mx-auto">
            <div className="relative flex items-center bg-white rounded-2xl shadow-xl p-2">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-[#14B8A6] to-[#0d9488] mr-2 shrink-0">
                <Sparkles size={16} className="text-white" />
                <span className="text-white text-xs font-semibold hidden sm:block">VokaAI</span>
              </div>
              <input
                type="text"
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAiSearch()}
                placeholder="Ceritakan kebutuhan Anda dalam Bahasa Indonesia..."
                className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-400 text-sm py-2"
              />
              {aiQuery && (
                <button onClick={() => { setAiQuery(""); setSearchQuery(""); setAiMode(false); setShowAiPanel(false); }} className="p-1.5 text-gray-400 hover:text-gray-600 mr-1">
                  <X size={16} />
                </button>
              )}
              <button
                onClick={handleAiSearch}
                className="px-5 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-medium hover:bg-[#1a3278] flex items-center gap-2 shrink-0"
              >
                {isSearching ? (
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                ) : (
                  <><Search size={14} /><span className="hidden sm:block">Cari</span></>
                )}
              </button>
            </div>

            {/* Quick suggestions */}
            <div className="flex flex-wrap gap-2 mt-3 justify-center">
              {AI_SUGGESTIONS.map((s) => (
                <button
                  key={s.query}
                  onClick={() => { setAiQuery(s.query); setSearchQuery(s.query); setShowAiPanel(true); setAiMode(true); }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs hover:bg-white/20 transition-colors"
                >
                  <Sparkles size={10} className="text-[#14B8A6]" />
                  {s.query}
                  <span className="text-blue-300">({s.matches})</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* AI Recommendation Panel */}
        {showAiPanel && aiMode && (
          <div className="mb-6 bg-gradient-to-r from-[#1E3A8A]/5 to-[#14B8A6]/5 rounded-2xl border border-[#1E3A8A]/10 p-5">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-r from-[#14B8A6] to-[#0d9488] flex items-center justify-center shrink-0">
                <Sparkles size={16} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-semibold text-[#1E3A8A]">VokaAI</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#14B8A6]/10 text-[#14B8A6] text-xs font-medium">AI Recommendation</span>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Saya menemukan <strong>{sortedProjects.length} inovasi</strong> yang relevan dengan pencarian{" "}
                  <strong>"{aiQuery}"</strong>. Hasil diurutkan berdasarkan kemiripan semantik dengan kebutuhan Anda.
                  {sortedProjects.length === 0 && (
                    <> Belum ada proyek yang cocok. Mau saya buatkan tiket kebutuhan ke kampus-kampus terkait?</>
                  )}
                </p>
                {sortedProjects.length === 0 && (
                  <button className="mt-3 flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E3A8A] text-white text-sm font-medium hover:bg-[#1a3278]">
                    <MessageSquare size={14} />
                    Kirim Kebutuhan ke Kampus
                  </button>
                )}
              </div>
              <button onClick={() => setShowAiPanel(false)} className="text-gray-400 hover:text-gray-600">
                <X size={18} />
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 shrink-0">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                  <SlidersHorizontal size={16} className="text-[#2563EB]" />
                  Filter
                </h3>
                <button
                  onClick={() => { setSelectedCategory("Semua"); setSelectedCampus("Semua"); setSelectedTRL("Semua"); }}
                  className="text-xs text-[#2563EB] hover:underline"
                >
                  Reset
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-5">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Kategori</div>
                <div className="space-y-1">
                  {CATEGORIES_FILTER.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedCategory === cat
                          ? "bg-[#1E3A8A]/10 text-[#1E3A8A] font-medium"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* TRL Filter */}
              <div className="mb-5">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">TRL/PML</div>
                <div className="space-y-1">
                  {TRL_OPTIONS.map((trl) => (
                    <button
                      key={trl}
                      onClick={() => setSelectedTRL(trl)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedTRL === trl
                          ? "bg-[#14B8A6]/10 text-[#0d9488] font-medium"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {trl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Campus Filter */}
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Politeknik</div>
                <div className="space-y-1">
                  {CAMPUSES.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedCampus(c)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedCampus === c
                          ? "bg-[#1E3A8A]/10 text-[#1E3A8A] font-medium"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <span className="truncate block">{c}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-5">
              <div className="text-sm text-gray-500">
                Menampilkan <strong className="text-gray-900">{sortedProjects.length}</strong> inovasi
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <button
                    onClick={() => setSortOpen(!sortOpen)}
                    className="flex items-center gap-1.5 text-sm text-gray-600 border border-gray-200 rounded-lg px-3 py-1.5 bg-white hover:bg-gray-50 transition-colors focus:outline-none cursor-pointer"
                  >
                    <span>Urutkan: {
                      sortBy === "relevance" ? "Relevansi" :
                      sortBy === "rating" ? "Rating Tertinggi" :
                      sortBy === "views" ? "Paling Dilihat" :
                      sortBy === "trl" ? "TRL Tertinggi" : "Relevansi"
                    }</span>
                    <ChevronDown size={14} className={`transition-transform duration-200 ${sortOpen ? "rotate-180" : ""}`} />
                  </button>
                  {sortOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setSortOpen(false)} />
                      <div className="absolute right-0 mt-1 w-44 bg-white border border-gray-100 rounded-xl shadow-lg py-1.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                        {[
                          { value: "relevance", label: "Relevansi" },
                          { value: "rating", label: "Rating Tertinggi" },
                          { value: "views", label: "Paling Dilihat" },
                          { value: "trl", label: "TRL Tertinggi" }
                        ].map((item) => (
                          <button
                            key={item.value}
                            onClick={() => {
                              setSortBy(item.value);
                              setSortOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                              sortBy === item.value
                                ? "bg-[#1E3A8A]/10 text-[#1E3A8A] font-semibold"
                                : "text-gray-600 hover:bg-gray-50"
                            }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
                <div className="flex items-center bg-white rounded-lg border border-gray-200 p-1">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-1.5 rounded-md transition-colors ${viewMode === "grid" ? "bg-[#1E3A8A] text-white" : "text-gray-400 hover:text-gray-600"}`}
                  >
                    <Grid3x3 size={16} />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-1.5 rounded-md transition-colors ${viewMode === "list" ? "bg-[#1E3A8A] text-white" : "text-gray-400 hover:text-gray-600"}`}
                  >
                    <List size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Projects Grid */}
            {sortedProjects.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <Search size={24} className="text-gray-400" />
                </div>
                <h3 className="text-gray-900 font-semibold mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Tidak Ada Hasil</h3>
                <p className="text-gray-500 text-sm mb-4">Tidak ada inovasi yang cocok dengan filter Anda.</p>
                <button
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E3A8A] text-white text-sm font-medium mx-auto hover:bg-[#1a3278]"
                >
                  <Sparkles size={14} />
                  Kirim Kebutuhan via VokaAI
                </button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {sortedProjects.map((project) => (
                  <div
                    key={project.id}
                    onClick={() => onNavigate("project-detail", project)}
                    className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg hover:shadow-blue-900/5 hover:-translate-y-1 transition-all cursor-pointer group"
                  >
                    <div className="relative h-44 overflow-hidden">
                      <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                      <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/90 text-xs font-semibold text-amber-600">
                        <Star size={10} className="fill-amber-400 text-amber-400" />
                        {project.rating}
                      </div>
                    </div>
                    <div className="p-4">
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-600">{project.category}</span>
                      <h3 className="text-gray-900 font-semibold mt-2 mb-1 text-sm group-hover:text-[#2563EB] transition-colors" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        {project.title}
                      </h3>
                      <p className="text-gray-500 text-xs leading-relaxed mb-3 line-clamp-2">{project.desc}</p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {project.tags.map((tag) => (
                          <span key={tag} className="px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 text-xs">{tag}</span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                        <div className="text-xs text-gray-400 truncate max-w-[60%]">{project.prodi}</div>
                        <div className="flex items-center gap-1">
                          {[...Array(9)].map((_, j) => (
                            <div key={j} className={`h-1 w-1 rounded-full ${j < project.trl ? "bg-[#14B8A6]" : "bg-gray-200"}`} />
                          ))}
                          <span className="text-xs text-gray-400 ml-1">TRL {project.trl}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {sortedProjects.map((project) => (
                  <div
                    key={project.id}
                    onClick={() => onNavigate("project-detail", project)}
                    className="bg-white rounded-xl border border-gray-100 p-4 flex gap-4 hover:shadow-md hover:border-[#2563EB]/20 transition-all cursor-pointer group"
                  >
                    <img src={project.image} alt={project.title} className="w-20 h-20 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 mr-2">{project.category}</span>
                          <h3 className="text-gray-900 font-semibold text-sm mt-1 group-hover:text-[#2563EB] transition-colors" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                            {project.title}
                          </h3>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <Star size={12} className="fill-amber-400 text-amber-400" />
                          <span className="text-xs font-semibold text-gray-700">{project.rating}</span>
                        </div>
                      </div>
                      <p className="text-gray-500 text-xs mt-1 line-clamp-1">{project.desc}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-xs text-gray-400">{project.campus}</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full" />
                        <div className="flex items-center gap-1">
                          {[...Array(9)].map((_, j) => (
                            <div key={j} className={`h-1.5 w-1.5 rounded-full ${j < project.trl ? "bg-[#14B8A6]" : "bg-gray-200"}`} />
                          ))}
                          <span className="text-xs text-gray-400 ml-1">TRL {project.trl}</span>
                        </div>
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
  );
}
