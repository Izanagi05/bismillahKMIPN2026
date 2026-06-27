import { useState, useEffect } from "react";
import { Building2, Search, Plus, MapPin, Globe, Edit2, Trash2, Shield, Loader2 } from "lucide-react";
import { SuperadminSidebar } from "../../components/layout/SuperadminSidebar";
import { politeknikService } from "../../services/politeknikService";

interface PolytechnicManagementProps {
  onNavigate: (page: string, data?: any) => void;
}

export function PolytechnicManagement({ onNavigate }: PolytechnicManagementProps) {
  const [sidebarCollapsed] = useState(false);
  const [polytechnics, setPolytechnics] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  useEffect(() => {
    politeknikService.getAll()
      .then(data => setPolytechnics(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: number) => {
    try {
      await politeknikService.delete(id);
      setPolytechnics(prev => prev.filter(p => p.politeknik_id !== id));
      setDeleteConfirm(null);
    } catch (err: any) {
      alert(err.message);
    }
  };

  const filteredData = polytechnics.filter(p =>
    p.nama?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.singkatan?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <SuperadminSidebar activePage="superadmin-polytechnic" onNavigate={onNavigate} sidebarCollapsed={sidebarCollapsed} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-gray-900 font-bold text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Manajemen Data Politeknik
            </h1>
            <p className="text-gray-400 text-xs mt-0.5">Kelola daftar institusi politeknik (Master Data)</p>
          </div>
          <button
            onClick={() => onNavigate("superadmin-polytechnic-create")}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-medium hover:bg-[#1a3278] shadow-sm transition-colors"
          >
            <Plus size={16} />
            Tambah Politeknik
          </button>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto">
            {/* Toolbar */}
            <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-5 flex items-center gap-3">
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5 border border-gray-200 flex-1">
                <Search size={16} className="text-gray-400" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama kampus, singkatan, atau provinsi..."
                  className="bg-transparent outline-none text-sm text-gray-600 w-full placeholder-gray-400"
                />
              </div>
            </div>

                    {/* Table */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                {loading ? (
                  <div className="py-16 flex items-center justify-center gap-3 text-gray-400">
                    <Loader2 size={20} className="animate-spin" />
                    <span className="text-sm">Memuat data...</span>
                  </div>
                ) : (
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50/50 border-b border-gray-100">
                      <th className="text-left py-4 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Nama Institusi</th>
                      <th className="text-left py-4 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Singkatan</th>
                      <th className="text-left py-4 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
                      <th className="text-left py-4 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status Kemitraan</th>
                      <th className="text-right py-4 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredData.map((poly) => (
                      <tr key={poly.politeknik_id} className="hover:bg-blue-50/30 transition-colors">
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#1E3A8A]/10 text-[#1E3A8A] flex items-center justify-center font-bold text-sm">
                              <Building2 size={18} />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                                {poly.nama}
                              </div>
                              <div className="text-[11px] text-gray-500 font-medium">ID: {poly.politeknik_id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-1.5 text-sm text-gray-600">
                            <Shield size={14} className="text-gray-400" />
                            {poly.singkatan || '-'}
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-1.5 text-sm text-gray-600">
                            {poly.email || <span className="text-gray-400 italic">Belum diatur</span>}
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            poly.status_kemitraan ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-gray-50 text-gray-500 border border-gray-200'
                          }`}>
                            <Globe size={10} /> {poly.status_kemitraan ? 'Mitra' : 'Umum'}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => onNavigate("superadmin-polytechnic-edit", { poly })}
                              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Edit Data"
                            >
                              <Edit2 size={16} />
                            </button>
                            {deleteConfirm === poly.politeknik_id ? (
                              <div className="flex items-center gap-1">
                                <button onClick={() => handleDelete(poly.politeknik_id)} className="px-2 py-1 text-xs bg-red-500 text-white rounded-lg hover:bg-red-600">Hapus</button>
                                <button onClick={() => setDeleteConfirm(null)} className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-lg">Batal</button>
                              </div>
                            ) : (
                              <button onClick={() => setDeleteConfirm(poly.politeknik_id)} className="p-2 rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors">
                                <Trash2 size={16} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>)}
                {!loading && filteredData.length === 0 && (
                  <div className="py-12 text-center">
                    <Building2 size={32} className="mx-auto text-gray-200 mb-3" />
                    <p className="text-gray-400 text-sm">Tidak ada data politeknik yang ditemukan.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
