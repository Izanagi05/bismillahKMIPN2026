import { useState, useEffect } from "react";
import {
  Building2, Users, Plus, Search, Edit2, Trash2, Mail, Phone,
  GraduationCap, Shield, Loader2
} from "lucide-react";
import { CampusAdminSidebar } from "../../components/layout/CampusAdminSidebar";
import apiClient from "../../services/api/client";
import { TableSkeleton } from "../../components/ui/LoadingComponents";

interface KaprodiManagementProps {
  onNavigate: (page: string, data?: any) => void;
}

export function KaprodiManagement({ onNavigate }: KaprodiManagementProps) {
  const [kaprodiList, setKaprodiList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    apiClient.get('/campus/kaprodi')
      .then(data => setKaprodiList(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredList = kaprodiList.filter(k =>
    k.nama?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    k.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <CampusAdminSidebar activePage="campus-admin-kaprodi" onNavigate={onNavigate} />

      {/* ── Main Content ── */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-gray-900 font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "18px" }}>
              Manajemen Kaprodi
            </h1>
            <p className="text-gray-400 text-xs mt-0.5">Kelola akun Kepala Program Studi di kampus Anda</p>
          </div>
          <button
            onClick={() => onNavigate("campus-admin-kaprodi-create")}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-medium hover:bg-[#1a3278] transition-colors shadow-sm"
          >
            <Plus size={16} />
            Tambah Kaprodi
          </button>
        </header>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-5xl mx-auto">

            {/* Filters */}
            <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-5 flex items-center gap-3">
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5 border border-gray-200 flex-1">
                <Search size={16} className="text-gray-400" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama Kaprodi atau Program Studi..."
                  className="bg-transparent outline-none text-sm text-gray-600 placeholder-gray-400 w-full"
                />
              </div>
            </div>

            {/* List */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50/50 border-b border-gray-100">
                      <th className="text-left py-4 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Nama & Prodi</th>
                      <th className="text-left py-4 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Kontak</th>
                      <th className="text-left py-4 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status Akun</th>
                      <th className="text-right py-4 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {loading ? (
                      <tr>
                        <td colSpan={4} className="p-0">
                          <div className="p-4"><TableSkeleton rows={4} cols={4} /></div>
                        </td>
                      </tr>
                    ) : filteredList.map((kaprodi) => (
                      <tr key={kaprodi.id} className="hover:bg-blue-50/30 transition-colors group">
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#1E3A8A]/10 text-[#1E3A8A] flex items-center justify-center font-bold text-sm shrink-0">
                              <Users size={18} />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-gray-900 group-hover:text-[#1E3A8A] transition-colors" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                                {kaprodi.nama}
                              </div>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <GraduationCap size={12} className="text-gray-400" />
                                <span className="text-[11px] text-gray-500 font-medium">{kaprodi.politeknik_prodi?.prodi?.nama || `ID Prodi: ${kaprodi.politeknik_prodi_id || '-'}`}</span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <div className="flex flex-col gap-1.5">
                            <div className="flex items-center gap-1.5 text-xs text-gray-600">
                              <Mail size={12} className="text-gray-400" />
                              {kaprodi.email}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-gray-600">
                              <Phone size={12} className="text-gray-400" />
                              {kaprodi.no_telp || '-'}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${kaprodi.is_active ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-red-50 text-red-600 border border-red-100'}`}>
                            <Shield size={10} /> {kaprodi.is_active ? 'Aktif' : 'Nonaktif'}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-right">
                          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => onNavigate("campus-admin-kaprodi-edit", { user_id:kaprodi.id ??99})}
                              className="p-2 rounded-xl text-gray-400 hover:text-[#1E3A8A] hover:bg-blue-50 transition-colors"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button className="p-2 rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {!loading && filteredList.length === 0 && (
                <div className="py-12 text-center">
                  <Users size={32} className="mx-auto text-gray-200 mb-3" />
                  <p className="text-gray-400 text-sm">Tidak ada Kaprodi ditemukan.</p>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
