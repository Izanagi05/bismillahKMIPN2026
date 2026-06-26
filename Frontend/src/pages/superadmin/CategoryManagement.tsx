import { useState } from "react";
import {
  Tag, Search, Plus, Edit2, Trash2, Hash, FolderOpen,
  CheckCircle, LayoutGrid
} from "lucide-react";
import { SuperadminSidebar } from "../../components/layout/SuperadminSidebar";

interface CategoryManagementProps {
  onNavigate: (page: string, data?: any) => void;
}

export const INITIAL_CATEGORIES = [
  { id: 1, name: "IoT & Embedded Systems", slug: "iot-embedded", description: "Proyek berbasis sensor, mikrokontroler, dan konektivitas perangkat.", projectCount: 38, status: "active" },
  { id: 2, name: "AgriTech", slug: "agritech", description: "Inovasi teknologi untuk sektor pertanian, perkebunan, dan perikanan.", projectCount: 25, status: "active" },
  { id: 3, name: "HealthTech", slug: "healthtech", description: "Solusi teknologi untuk kesehatan, alat medis, dan telemedicine.", projectCount: 19, status: "active" },
  { id: 4, name: "EdTech", slug: "edtech", description: "Platform dan alat bantu pembelajaran digital.", projectCount: 14, status: "active" },
  { id: 5, name: "Manufaktur & Industri", slug: "manufaktur", description: "Otomasi proses produksi, robotika, dan kendali industri.", projectCount: 21, status: "active" },
  { id: 6, name: "Energi Terbarukan", slug: "energi-terbarukan", description: "Panel surya, biogas, PLTA, dan teknologi hijau lainnya.", projectCount: 17, status: "active" },
  { id: 7, name: "Smart City", slug: "smart-city", description: "Infrastruktur kota pintar: parkir, lampu, sampah, dan transportasi.", projectCount: 11, status: "active" },
  { id: 8, name: "Kelautan & Perikanan", slug: "kelautan", description: "Teknologi pengolahan hasil laut, monitoring perairan, dan budidaya.", projectCount: 9, status: "active" },
  { id: 9, name: "Teknologi & IT", slug: "teknologi-it", description: "Pengembangan perangkat lunak, aplikasi web, dan sistem informasi.", projectCount: 32, status: "active" },
  { id: 10, name: "Konstruksi & Sipil", slug: "sipil", description: "Material bangunan inovatif, struktur, dan manajemen proyek sipil.", projectCount: 6, status: "inactive" },
];

export function CategoryManagement({ onNavigate }: CategoryManagementProps) {
  const [sidebarCollapsed] = useState(false);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const filteredData = categories.filter(c => {
    const matchSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.slug.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = filterStatus === "all" || c.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const activeCount = categories.filter(c => c.status === "active").length;
  const totalProjects = categories.reduce((sum, c) => sum + c.projectCount, 0);

  const handleDelete = (id: number) => {
    setCategories(prev => prev.filter(c => c.id !== id));
    setDeleteConfirm(null);
  };

  return (
    <div className="flex h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <SuperadminSidebar activePage="superadmin-categories" onNavigate={onNavigate} sidebarCollapsed={sidebarCollapsed} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-gray-900 font-bold text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Manajemen Kategori
            </h1>
            <p className="text-gray-400 text-xs mt-0.5">Kelola kategori proyek yang digunakan di seluruh platform</p>
          </div>
          <button
            onClick={() => onNavigate("superadmin-category-form", { mode: "create" })}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-medium hover:bg-[#1a3278] shadow-sm transition-colors"
          >
            <Plus size={16} />
            Tambah Kategori
          </button>
        </header>

        {/* Body */}
        <div data-lenis-prevent="true" className="flex-1 overflow-y-auto" data-lenis-prevent="true p-6">
          <div className="max-w-6xl mx-auto">

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { label: "Total Kategori", value: categories.length, icon: <LayoutGrid size={18} />, color: "bg-blue-50 text-blue-600" },
                { label: "Kategori Aktif", value: activeCount, icon: <CheckCircle size={18} />, color: "bg-green-50 text-green-600" },
                { label: "Total Proyek Terindeks", value: totalProjects, icon: <FolderOpen size={18} />, color: "bg-purple-50 text-purple-600" },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4 shadow-sm">
                  <div className={`p-3 rounded-xl ${s.color}`}>{s.icon}</div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{s.value}</div>
                    <div className="text-xs text-gray-500">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Toolbar */}
            <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-5 flex items-center gap-3">
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5 border border-gray-200 flex-1">
                <Search size={16} className="text-gray-400" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama kategori, slug, atau deskripsi..."
                  className="bg-transparent outline-none text-sm text-gray-600 w-full placeholder-gray-400"
                />
              </div>
              <div className="flex items-center gap-1.5">
                {["all", "active", "inactive"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilterStatus(f)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filterStatus === f ? "bg-[#1E3A8A] text-white" : "text-gray-500 hover:bg-gray-100"}`}
                  >
                    {f === "all" ? "Semua" : f === "active" ? "Aktif" : "Nonaktif"}
                  </button>
                ))}
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-700" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {filteredData.length} Kategori
                </span>
                <span className="text-xs text-gray-400">
                  Kategori ini ditampilkan sebagai filter di halaman eksplorasi publik
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50/50 border-b border-gray-100">
                      <th className="text-left py-3.5 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Nama Kategori</th>
                      <th className="text-left py-3.5 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Slug / ID</th>
                      <th className="text-left py-3.5 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Deskripsi</th>
                      <th className="text-left py-3.5 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Proyek</th>
                      <th className="text-left py-3.5 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="text-right py-3.5 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredData.map((cat) => (
                      <tr key={cat.id} className="hover:bg-blue-50/30 transition-colors group">
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-[#1E3A8A]/8 text-[#1E3A8A] flex items-center justify-center shrink-0">
                              <Tag size={16} />
                            </div>
                            <div className="font-semibold text-sm text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                              {cat.name}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-1.5 text-xs text-gray-500 font-mono bg-gray-50 px-2 py-1 rounded-lg w-fit">
                            <Hash size={11} className="text-gray-400" />
                            {cat.slug}
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <p className="text-xs text-gray-500 max-w-xs truncate">{cat.description}</p>
                        </td>
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-700">
                            <FolderOpen size={14} className="text-gray-400" />
                            {cat.projectCount}
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${cat.status === 'active' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-red-50 text-red-600 border border-red-100'}`}>
                            <CheckCircle size={10} />
                            {cat.status === 'active' ? 'Aktif' : 'Nonaktif'}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => onNavigate("superadmin-category-form", { mode: "edit", category: cat })}
                              className="p-2 rounded-xl text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                              title="Edit"
                            >
                              <Edit2 size={15} />
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(cat.id)}
                              className="p-2 rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                              title="Hapus"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredData.length === 0 && (
                  <div className="py-14 text-center">
                    <Tag size={32} className="mx-auto text-gray-200 mb-3" />
                    <p className="text-gray-400 text-sm">Tidak ada kategori yang ditemukan.</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Delete Confirm Modal */}
      {deleteConfirm !== null && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
              <Trash2 size={22} className="text-red-500" />
            </div>
            <h3 className="font-bold text-gray-900 mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Hapus Kategori?</h3>
            <p className="text-gray-500 text-sm mb-5">
              Menghapus kategori ini akan menghapusnya dari filter publik. Proyek yang sudah menggunakan kategori ini tidak akan terhapus.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors"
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
