import { useEffect, useMemo, useRef, useState } from "react";
import {
Search,
ChevronDown,
X,
Sparkles,
Grid3x3,
List,
SlidersHorizontal,
MessageSquare,
Loader2,
} from "lucide-react";

import { CardComponent } from "../../components/user/CardComponent";
import apiClient from "../../services/api/client";
import { CardSkeleton } from "../../components/ui/LoadingComponents";

interface ProjectExploreProps {
onNavigate: (page: string, data?: any) => void;
initialQuery?: string;
initialCategory?: string;
}

interface SemanticMeta {
status?: string;
original_query?: string;
rewritten_query?: string;
total?: number;
}

const INITIAL_PROJECTS: any[] = [];

const AI_SUGGESTIONS = [
{ query: "mesin pertanian otomatis", matches: 14 },
{ query: "aplikasi digital UMKM", matches: 23 },
{ query: "sistem monitoring IoT", matches: 31 },
{ query: "pengolahan limbah", matches: 18 },
{ query: "kesehatan digital", matches: 19 },
];

function normalizeText(value: any) {
return String(value ?? "").toLowerCase().trim();
}

function extractArray(payload: any) {
if (Array.isArray(payload)) return payload;
if (Array.isArray(payload?.data)) return payload.data;
if (Array.isArray(payload?.results)) return payload.results;
return [];
}

function findByNormalizedName(list: any[], targetName: string) {
const target = normalizeText(targetName);

return list.find((item: any) => {
const nama = item?.nama ?? item?.name ?? "";
return normalizeText(nama) === target;
});
}

export function ProjectExplore({
onNavigate,
initialQuery = "",
initialCategory = "",
}: ProjectExploreProps) {
const [aiQuery, setAiQuery] = useState(initialQuery);
const [activeSemanticQuery, setActiveSemanticQuery] = useState(
initialQuery.trim()
);

const [selectedCategory, setSelectedCategory] = useState(
initialCategory || "Semua"
);
const [selectedCampus, setSelectedCampus] = useState("Semua");

const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
const [sortBy, setSortBy] = useState("relevance");
const [sortOpen, setSortOpen] = useState(false);

const [showAiPanel, setShowAiPanel] = useState(!!initialQuery);
const [isSearching, setIsSearching] = useState(false);

const [dynamicCampuses, setDynamicCampuses] = useState<string[]>(["Semua"]);
const [campusSearch, setCampusSearch] = useState("");
const [dynamicCategories, setDynamicCategories] = useState<string[]>(["Semua"]);

const [masterCategories, setMasterCategories] = useState<any[]>([]);
const [masterCampuses, setMasterCampuses] = useState<any[]>([]);

const [allProjects, setAllProjects] = useState<any[]>(INITIAL_PROJECTS);
const [semanticResults, setSemanticResults] = useState<any[]>([]);
const [semanticMeta, setSemanticMeta] = useState<SemanticMeta>({});

const [dataLoading, setDataLoading] = useState(true);
const [semanticLoading, setSemanticLoading] = useState(false);
const [currentPage, setCurrentPage] = useState(1);

const hasSemanticQuery = activeSemanticQuery.trim().length > 0;
const hasAutoSearchedRef = useRef(false);

useEffect(() => {
setCurrentPage(1);
}, [selectedCategory, selectedCampus, activeSemanticQuery, viewMode, sortBy]);

useEffect(() => {
const loadData = async () => {
try {
setDataLoading(true);


    const [projectsData, categoriesData, campusesData] = await Promise.all([
      apiClient.get("/projects"),
      apiClient.get("/kategori"),
      apiClient.get("/politeknik"),
    ]);

    const projectsArray = extractArray(projectsData);
    const categoriesArray = extractArray(categoriesData);
    const campusesArray = extractArray(campusesData);

    setMasterCategories(categoriesArray);
    setMasterCampuses(campusesArray);

    const publishedData = projectsArray.filter(
      (d: any) => d.is_published === 1 || d.is_published === true
    );

    const mapped = publishedData.map((d: any) => ({
      id: d.project_id || d.id,
      title: d.judul || "",
      subtitle: d.subtitle || "",
      desc: d.deskripsi_singkat || d.deskripsi_detail || "",
      category: d.kategori?.nama || d.kategori || "Umum",
      campus:
        d.politeknik_prodi?.politeknik?.nama ||
        d.politeknik?.nama ||
        d.politeknik ||
        "Politeknik Negeri",
      prodi: d.politeknik_prodi?.prodi?.nama || d.prodi || "Program Studi",
      tags: d.tags
        ? typeof d.tags === "string"
          ? d.tags.split(",").map((t: string) => t.trim()).filter(Boolean)
          : d.tags
        : [],
      image:
        d.thumbnail_url ||
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=250&fit=crop",
      color: "from-blue-500 to-cyan-500",
      rating: 0,
      views: d.jumlah_dilihat || 0,
      score: d.score ?? 0,
      kategoriId: d.kategori_id ?? d.kategori?.kategori_id ?? null,
      politeknikId:
        d.politeknik_id ?? d.politeknik?.politeknik_id ?? null,
      originalData: d,
    }));

    mapped.sort((a: any, b: any) => (b.id || 0) - (a.id || 0));
    setAllProjects(mapped);

    const catList = categoriesArray
      .map((c: any) => c.nama || c.name)
      .filter(Boolean);

    const campusList = campusesArray
      .map((c: any) => c.nama || c.name)
      .filter(Boolean);

    setDynamicCategories(["Semua", ...catList]);
    setDynamicCampuses(["Semua", ...campusList]);
  } catch (err) {
    console.error("Error fetching data:", err);
  } finally {
    setDataLoading(false);
  }
};

loadData();


}, []);

const buildSemanticPayload = (queryOverride?: string) => {
const query = (queryOverride ?? aiQuery).trim();


return {
  query,
  top_k: 20,
};


};

const handleSemanticSearch = async (queryOverride?: string) => {
const query = (queryOverride ?? aiQuery).trim();
if (!query) return;


try {
  setSemanticLoading(true);
  setIsSearching(true);
  setShowAiPanel(true);

  const payload = buildSemanticPayload(query);
  const response = await apiClient.post("/searchSemantic", payload);

  const data = response?.data ?? response;
  const results = Array.isArray(data?.results) ? data.results : [];

  const mapped = results.map((item: any) => ({
    id: item.project_id,
    title: item.judul || "",
    subtitle: "",
    desc: item.deskripsi_singkat || item.deskripsi_detail || "",
    category: item.kategori || "Umum",
    campus: item.politeknik || "Politeknik Negeri",
    prodi: item.prodi || "Program Studi",
    tags: [],
    image:
      item.thumbnail_url ||
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=250&fit=crop",
    color: "from-emerald-500 to-cyan-500",
    rating: 0,
    views: 0,
    score: item.score ?? 0,
    kategoriId: item.kategori_id ?? null,
    politeknikId: item.politeknik_id ?? null,
    originalData: item,
  }));

  setSemanticResults(mapped);
  setSemanticMeta({
    status: data?.status,
    original_query: data?.original_query,
    rewritten_query: data?.rewritten_query,
    total: data?.total ?? mapped.length,
  });
  setActiveSemanticQuery(query);
  setCurrentPage(1);
} catch (err) {
  console.error("Semantic search error:", err);
  setSemanticResults([]);
  setSemanticMeta({});
  setActiveSemanticQuery(query);
  setCurrentPage(1);
} finally {
  setSemanticLoading(false);
  setIsSearching(false);
}


};

useEffect(() => {
if (dataLoading) return;
if (!initialQuery.trim()) return;
if (hasAutoSearchedRef.current) return;


hasAutoSearchedRef.current = true;
setAiQuery(initialQuery);
setShowAiPanel(true);
handleSemanticSearch(initialQuery);
// eslint-disable-next-line react-hooks/exhaustive-deps


}, [dataLoading, initialQuery]);

const getSelectedCategoryId = () => {
if (selectedCategory === "Semua") return null;
const kategori = findByNormalizedName(masterCategories, selectedCategory);
return kategori?.kategori_id ?? kategori?.id ?? null;
};

const getSelectedCampusId = () => {
if (selectedCampus === "Semua") return null;
const kampus = findByNormalizedName(masterCampuses, selectedCampus);
return kampus?.politeknik_id ?? kampus?.id ?? null;
};

const filteredProjects = useMemo(() => {
if (hasSemanticQuery) {
const selectedCategoryId = getSelectedCategoryId();
const selectedCampusId = getSelectedCampusId();


  return semanticResults.filter((p) => {
    const catMatch =
      selectedCategory === "Semua" ||
      (selectedCategoryId !== null &&
        Number(p.kategoriId) === Number(selectedCategoryId));

    const campusMatch =
      selectedCampus === "Semua" ||
      (selectedCampusId !== null &&
        Number(p.politeknikId) === Number(selectedCampusId));

    return catMatch && campusMatch;
  });
}

return allProjects.filter((p) => {
  const catMatch =
    selectedCategory === "Semua" ||
    normalizeText(p.category) === normalizeText(selectedCategory);

  const campusMatch =
    selectedCampus === "Semua" ||
    normalizeText(p.campus) === normalizeText(selectedCampus);

  return catMatch && campusMatch;
});


}, [
allProjects,
semanticResults,
hasSemanticQuery,
selectedCategory,
selectedCampus,
masterCategories,
masterCampuses,
]);

const sortedProjects = useMemo(() => {
const items = [...filteredProjects];


return items.sort((a, b) => {
  if (sortBy === "rating") return (b.rating ?? 0) - (a.rating ?? 0);
  if (sortBy === "views") return (b.views ?? 0) - (a.views ?? 0);
  if (hasSemanticQuery) return (b.score ?? 0) - (a.score ?? 0);
  return 0;
});


}, [filteredProjects, sortBy, hasSemanticQuery]);

const filteredCampuses = dynamicCampuses.filter(
(c) => c === "Semua" || c.toLowerCase().includes(campusSearch.toLowerCase())
);

const PROJECTS_PER_PAGE = 6;
const totalPages = Math.ceil(sortedProjects.length / PROJECTS_PER_PAGE);
const indexOfLastProject = currentPage * PROJECTS_PER_PAGE;
const indexOfFirstProject = indexOfLastProject - PROJECTS_PER_PAGE;
const currentProjects = sortedProjects.slice(
indexOfFirstProject,
indexOfLastProject
);

const handleSearchClick = async () => {
const query = aiQuery.trim();
if (!query) return;
await handleSemanticSearch(query);
};

const handleClearSearch = () => {
setAiQuery("");
setActiveSemanticQuery("");
setSemanticResults([]);
setSemanticMeta({});
setShowAiPanel(false);
setCurrentPage(1);
};

const handleResetFilters = () => {
setSelectedCategory("Semua");
setSelectedCampus("Semua");
setCampusSearch("");
setSortBy("relevance");
setCurrentPage(1);
};
const hitVokaBubble = () => {
  localStorage.setItem(
    "VOKA_AI_TRIGGER",
    JSON.stringify({
      type: "NO_RESULT_SEARCH",
      query: aiQuery.trim(),
      timestamp: Date.now(),
    })
  );

  window.dispatchEvent(new CustomEvent("VOKA_AI_OPEN"));
};

return (
<div
className="min-h-screen bg-gray-50"
style={{ fontFamily: "'Inter', sans-serif" }}
> <div className="bg-gradient-to-br from-[#1E3A8A] to-[#1e40af] pt-24 pb-8"> <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> <div className="text-center mb-8">
<h1
className="text-white mb-2"
style={{
fontFamily: "'Plus Jakarta Sans', sans-serif",
fontSize: "clamp(24px, 3vw, 40px)",
fontWeight: 700,
}}
>
Eksplorasi Inovasi Vokasi </h1> <p className="text-blue-200 text-sm">
{hasSemanticQuery
? semanticMeta.total
? `${semanticMeta.total} hasil semantic ditemukan`
: "Cari dengan semantic search dan filter tambahan"
: `${allProjects.length} inovasi tersedia dari 142 politeknik se-Indonesia`} </p> </div>


      <div className="max-w-3xl mx-auto">
        <div className="relative flex items-center bg-white rounded-2xl shadow-xl p-2">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-[#14B8A6] to-[#0d9488] mr-2 shrink-0">
            <Sparkles size={16} className="text-white" />
            <span className="text-white text-xs font-semibold hidden sm:block">
              VokaAI
            </span>
          </div>

          <input
            type="text"
            value={aiQuery}
            onChange={(e) => setAiQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearchClick();
            }}
            placeholder="Ceritakan kebutuhan Anda dalam Bahasa Indonesia..."
            className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-400 text-sm py-2"
          />

          {aiQuery && (
            <button
              onClick={handleClearSearch}
              className="p-1.5 text-gray-400 hover:text-gray-600 mr-1"
            >
              <X size={16} />
            </button>
          )}

          <button
            onClick={handleSearchClick}
            className="px-5 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-medium hover:bg-[#1a3278] flex items-center gap-2 shrink-0"
          >
            {semanticLoading || isSearching ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <>
                <Search size={14} />
                <span className="hidden sm:block">Cari</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mt-3 justify-center">
          {AI_SUGGESTIONS.map((s) => (
            <button
              key={s.query}
              onClick={() => {
                setAiQuery(s.query);
                handleSemanticSearch(s.query);
              }}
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
    {showAiPanel && hasSemanticQuery && (
      <div className="mb-6 bg-gradient-to-r from-[#1E3A8A]/5 to-[#14B8A6]/5 rounded-2xl border border-[#1E3A8A]/10 p-5">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-r from-[#14B8A6] to-[#0d9488] flex items-center justify-center shrink-0">
            <Sparkles size={16} className="text-white" />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="text-sm font-semibold text-[#1E3A8A]">
                VokaAI
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#14B8A6]/10 text-[#14B8A6] text-xs font-medium">
                Semantic Recommendation
              </span>
              {semanticMeta.total !== undefined && (
                <span className="px-2 py-0.5 rounded-full bg-[#1E3A8A]/10 text-[#1E3A8A] text-xs font-medium">
                  {semanticMeta.total} hasil
                </span>
              )}
            </div>

            <p className="text-gray-700 text-sm leading-relaxed">
              Saya menemukan{" "}
              <strong>{sortedProjects.length} inovasi</strong> yang relevan
              dengan pencarian <strong>"{activeSemanticQuery}"</strong>.
              {semanticMeta.rewritten_query && (
                <>
                  {" "}
                  Query hasil rewrite:{" "}
                  <strong>"{semanticMeta.rewritten_query}"</strong>.
                </>
              )}
            </p>

            {(selectedCategory !== "Semua" || selectedCampus !== "Semua") && (
              <p className="mt-2 text-xs text-gray-500">
                Filter aktif:
                {selectedCategory !== "Semua"
                  ? ` kategori "${selectedCategory}"`
                  : ""}
                {selectedCampus !== "Semua"
                  ? ` • politeknik "${selectedCampus}"`
                  : ""}
              </p>
            )}

            {semanticMeta.original_query && (
              <p className="mt-1 text-xs text-gray-500">
                Original query: {semanticMeta.original_query}
              </p>
            )}

            {sortedProjects.length === 0 && !semanticLoading && (
              <>
                <p className="mt-3 text-sm text-gray-600">
                  Belum ada proyek yang cocok. Coba ubah query atau filter
                  kategori/politeknik.
                </p>
                <button className="mt-3 flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E3A8A] text-white text-sm font-medium hover:bg-[#1a3278]">
                  <MessageSquare size={14} />
                  Kirim Kebutuhan ke Kampus
                </button>
              </>
            )}
          </div>

          <button
            onClick={() => setShowAiPanel(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={18} />
          </button>
        </div>
      </div>
    )}

    <div className="flex flex-col lg:flex-row gap-6">
      <aside className="lg:w-64 shrink-0">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <SlidersHorizontal size={16} className="text-[#2563EB]" />
              Filter
            </h3>
            <button
              onClick={handleResetFilters}
              className="text-xs text-[#2563EB] hover:underline"
            >
              Reset
            </button>
          </div>

          <div className="mb-5">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Kategori
            </div>
            <div className="space-y-1 max-h-44 overflow-y-auto pr-1">
              {dynamicCategories.map((cat) => (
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

          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Politeknik
            </div>

            <div className="mb-2.5 relative">
              <Search
                size={13}
                className="absolute left-2.5 top-2.5 text-gray-400"
              />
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
                <div className="text-xs text-gray-400 text-center py-4">
                  Politeknik tidak ditemukan
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>

      <div className="flex-1">
        <div className="flex items-center justify-between mb-5">
          <div className="text-sm text-gray-500">
            Menampilkan{" "}
            <strong className="text-gray-900">{sortedProjects.length}</strong>{" "}
            inovasi
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                onClick={() => setSortOpen(!sortOpen)}
                className="flex items-center gap-1.5 text-sm text-gray-600 border border-gray-200 rounded-lg px-3 py-1.5 bg-white hover:bg-gray-50 transition-colors focus:outline-none cursor-pointer"
              >
                <span>
                  Urutkan:{" "}
                  {sortBy === "relevance"
                    ? "Relevansi"
                    : sortBy === "rating"
                    ? "Rating Tertinggi"
                    : sortBy === "views"
                    ? "Paling Dilihat"
                    : "Relevansi"}
                </span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${
                    sortOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {sortOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setSortOpen(false)}
                  />
                  <div className="absolute right-0 mt-1 w-44 bg-white border border-gray-100 rounded-xl shadow-lg py-1.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    {[
                      { value: "relevance", label: "Relevansi" },
                      { value: "rating", label: "Rating Tertinggi" },
                      { value: "views", label: "Paling Dilihat" },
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
                className={`p-1.5 rounded-md transition-colors ${
                  viewMode === "grid"
                    ? "bg-[#1E3A8A] text-white"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                <Grid3x3 size={16} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-1.5 rounded-md transition-colors ${
                  viewMode === "list"
                    ? "bg-[#1E3A8A] text-white"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        {dataLoading || semanticLoading ? (
          <CardSkeleton count={9} />
        ) : sortedProjects.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <Search size={24} className="text-gray-400" />
            </div>
            <h3
              className="text-gray-900 font-semibold mb-2"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Tidak Ada Hasil
            </h3>
            <p className="text-gray-500 text-sm mb-4">
              Tidak ada inovasi yang cocok dengan filter Anda.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("Semua");
                setSelectedCampus("Semua");
                setCampusSearch("");
                setAiQuery("");
                setActiveSemanticQuery("");
                setSemanticResults([]);
                setSemanticMeta({});
                setShowAiPanel(false);
                setSortBy("relevance");
                setCurrentPage(1);
                hitVokaBubble();
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E3A8A] text-white text-sm font-medium mx-auto hover:bg-[#1a3278]"
            >
              <Sparkles size={14} />
              {/* Reset Filter Pencarian */}
              Tanya Voka AI
            </button>
          </div>
        ) : (
          <div>
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                  : "space-y-3 max-w-3xl"
              }
            >
              {currentProjects.map((project) => (
                <CardComponent
                  key={project.id}
                  project={project}
                  variant={viewMode}
                  onClick={() => onNavigate("project-detail", project)}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  disabled={currentPage === 1}
                  onClick={() => {
                    setCurrentPage((prev) => Math.max(prev - 1, 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Sebelumnya
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      onClick={() => {
                        setCurrentPage(page);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className={`w-9 h-9 rounded-xl text-xs font-semibold transition-all ${
                        currentPage === page
                          ? "bg-[#1E3A8A] text-white shadow-md shadow-blue-900/10"
                          : "border border-gray-200 text-gray-600 bg-white hover:bg-gray-50"
                      }`}
                    >
                      {page}
                    </button>
                  )
                )}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => {
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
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
