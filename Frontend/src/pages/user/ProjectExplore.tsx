import { useState, useEffect } from "react";
import {
  Search, Filter, Star, ChevronDown, X, Sparkles, ArrowRight,
  Grid3x3, List, TrendingUp, SlidersHorizontal, BookOpen, Zap,
  Globe, Users, Award, ExternalLink, MessageSquare, Loader2
} from "lucide-react";
import { CardComponent } from "../../components/user/CardComponent";
import apiClient from "../../services/api/client";
import { CardSkeleton } from "../../components/ui/LoadingComponents";

interface ProjectExploreProps {
  onNavigate: (page: string, data?: any) => void;
  initialQuery?: string;
  initialCategory?: string;
}

const INITIAL_PROJECTS: any[] = [];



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

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("relevance");
  const [sortOpen, setSortOpen] = useState(false);
  const [aiMode, setAiMode] = useState(!!initialQuery);
  const [aiQuery, setAiQuery] = useState(initialQuery);
  const [isSearching, setIsSearching] = useState(false);
  const [showAiPanel, setShowAiPanel] = useState(!!initialQuery);
  
  const [dynamicCampuses, setDynamicCampuses] = useState<string[]>(["Semua"]);
  const [campusSearch, setCampusSearch] = useState("");
  const [dynamicCategories, setDynamicCategories] = useState<string[]>(["Semua"]);
  const [allProjects, setAllProjects] = useState<any[]>(INITIAL_PROJECTS);
  const [dataLoading, setDataLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, selectedCampus]);

  useEffect(() => {
    Promise.all([
      apiClient.get('/projects'),
      apiClient.get('/kategori'),
      apiClient.get('/politeknik')
    ])
    .then(([projectsData, categoriesData, campusesData]) => {
      const publishedData = projectsData.filter((d: any) => d.is_published === 1 || d.is_published === true);
      const mapped = publishedData.map((d: any) => ({
        id: d.project_id || d.id,
        title: d.judul,
        subtitle: d.subtitle || "",
        desc: d.deskripsi_singkat || d.deskripsi_detail,
        category: d.kategori?.nama || "Umum",
        campus: d.politeknik_prodi?.politeknik?.nama || "Politeknik Negeri",
        prodi: d.politeknik_prodi?.prodi?.nama || "Program Studi",
        tags: d.tags ? (typeof d.tags === 'string' ? d.tags.split(',') : d.tags) : [],
        image: d.thumbnail_url || "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=250&fit=crop",
        color: "from-blue-500 to-cyan-500",
        rating: 0,
        views: d.jumlah_dilihat || 0,
        originalData: d
      }));
      
      mapped.sort((a: any, b: any) => b.id - a.id);
      setAllProjects(mapped);
      
      // With apiClient, data is unwrapped automatically
      const catArray = Array.isArray(categoriesData) ? categoriesData : [];
      const campusArray = Array.isArray(campusesData) ? campusesData : [];

      const catList = catArray.map((c: any) => c.nama).filter(Boolean);
      const campusList = campusArray.map((c: any) => c.nama).filter(Boolean);
      
      setDynamicCategories(["Semua", ...catList]);
      setDynamicCampuses(["Semua", ...campusList]);
    })
    .catch(err => console.error("Error fetching data:", err))
    .finally(() => setDataLoading(false));
  }, []);

  const filteredProjects = allProjects.filter((p) => {
    const qMatch = !searchQuery || p.title.toLowerCase().includes(searchQuery.toLowerCase()) || (p.desc && p.desc.toLowerCase().includes(searchQuery.toLowerCase())) || p.tags.some((t: string) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const catMatch = selectedCategory === "Semua" || p.category === selectedCategory;
    const campusMatch = selectedCampus === "Semua" || p.campus === selectedCampus;
    return qMatch && catMatch && campusMatch;
  });

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "views") return b.views - a.views;
    return 0;
  });

  const filteredCampuses = dynamicCampuses.filter(c => 
    c.toLowerCase().includes(campusSearch.toLowerCase()) || c === "Semua"
  );

  const PROJECTS_PER_PAGE = 6;
  const totalPages = Math.ceil(sortedProjects.length / PROJECTS_PER_PAGE);
  const indexOfLastProject = currentPage * PROJECTS_PER_PAGE;
  const indexOfFirstProject = indexOfLastProject - PROJECTS_PER_PAGE;
  const currentProjects = sortedProjects.slice(indexOfFirstProject, indexOfLastProject);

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
              {allProjects.length} inovasi tersedia dari 142 politeknik se-Indonesia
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
                  onClick={() => { setSelectedCategory("Semua"); setSelectedCampus("Semua"); }}
                  className="text-xs text-[#2563EB] hover:underline"
                >
                  Reset
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-5">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Kategori</div>
                <div className="space-y-1 max-h-44 overflow-y-auto pr-1">
                  {dynamicCategories.map(cat => (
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

              {/* Campus Filter */}
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Politeknik</div>
                
                <div className="mb-2.5 relative">
                  <Search size={13} className="absolute left-2.5 top-2.5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Cari politeknik..."
                    value={campusSearch}
                    onChange={(e) => setCampusSearch(e.target.value)}
                    className="w-full pl-7 pr-2.5 py-1.5 rounded-lg border border-gray-200 text-xs outline-none focus:border-[#2563EB] transition-colors bg-gray-50/50"
                  />
                </div>

                <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                  {filteredCampuses.map((c) => (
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
                  {filteredCampuses.length === 0 && (
                    <div className="text-xs text-gray-400 text-center py-4">Politeknik tidak ditemukan</div>
                  )}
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
                      sortBy === "views" ? "Paling Dilihat" : "Relevansi"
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
                          { value: "views", label: "Paling Dilihat" }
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

            {/* Projects Grid/List */}
            {dataLoading ? (
              <CardSkeleton count={9} />
            ) : sortedProjects.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <Search size={24} className="text-gray-400" />
                </div>
                <h3 className="text-gray-900 font-semibold mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Tidak Ada Hasil</h3>
                <p className="text-gray-500 text-sm mb-4">Tidak ada inovasi yang cocok dengan filter Anda.</p>
                <button
                  onClick={() => { setSearchQuery(""); setSelectedCategory("Semua"); setSelectedCampus("Semua"); setAiMode(false); }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E3A8A] text-white text-sm font-medium mx-auto hover:bg-[#1a3278]"
                >
                  <Sparkles size={14} />
                  Reset Filter Pencarian
                </button>
              </div>
            ) : (
              <div>
                <div className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5" : "space-y-3 max-w-3xl"}>
                  {currentProjects.map((project) => (
                    <CardComponent 
                      key={project.id} 
                      project={project} 
                      variant={viewMode} 
                      onClick={() => onNavigate("project-detail", project)} 
                    />
                  ))}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-10">
                    <button
                      disabled={currentPage === 1}
                      onClick={() => { setCurrentPage(prev => Math.max(prev - 1, 1)); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                      className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Sebelumnya
                    </button>
                    
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => { setCurrentPage(page); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                        className={`w-9 h-9 rounded-xl text-xs font-semibold transition-all ${
                          currentPage === page
                            ? "bg-[#1E3A8A] text-white shadow-md shadow-blue-900/10"
                            : "border border-gray-200 text-gray-600 bg-white hover:bg-gray-50"
                        }`}
                      >
                        {page}
                      </button>
                    ))}

                    <button
                      disabled={currentPage === totalPages}
                      onClick={() => { setCurrentPage(prev => Math.min(prev + 1, totalPages)); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                      className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Selanjutnya
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
