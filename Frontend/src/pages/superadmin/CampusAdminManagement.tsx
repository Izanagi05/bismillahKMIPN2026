import { useState, useEffect } from "react";
import { Users, Search, Plus, Building2, Edit2, Trash2, Shield, Mail, Loader2 } from "lucide-react";
import { SuperadminSidebar } from "../../components/layout/SuperadminSidebar";
import apiClient from "../../services/api/client";

interface CampusAdminManagementProps {
  onNavigate: (page: string, data?: any) => void;
}

export function CampusAdminManagement({ onNavigate }: CampusAdminManagementProps) {
  const [sidebarCollapsed] = useState(false);
  const [admins, setAdmins] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    apiClient.get('/superadmin/campus-admin')
      .then((res: any) => setAdmins(res))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredData = admins.filter(a =>
    a.nama?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.politeknik?.nama?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <SuperadminSidebar activePage="superadmin-campus-admin" onNavigate={onNavigate} sidebarCollapsed={sidebarCollapsed} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-gray-900 font-bold text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Akun Campus Admin
            </h1>
            <p className="text-gray-400 text-xs mt-0.5">Kelola kredensial Admin Utama untuk masing-masing Politeknik (1 Akun = 1 Kampus)</p>
          </div>
          <button 
            onClick={() => onNavigate("superadmin-campus-admin-create")} 
            className="px-4 py-2 bg-[#1E3A8A] text-white text-sm font-semibold rounded-xl hover:bg-[#1a3278] transition-colors flex items-center gap-2"
          >
            <Plus size={16} />
            Admin Baru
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
                  placeholder="Cari nama admin, email, atau politeknik..."
                  className="bg-transparent outline-none text-sm text-gray-600 w-full placeholder-gray-400"
                />
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50/50 border-b border-gray-100">
                      <th className="text-left py-4 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Identitas Admin</th>
                      <th className="text-left py-4 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Institusi Politeknik</th>
                      <th className="text-left py-4 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Akses Terakhir</th>
                      <th className="text-left py-4 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="text-right py-4 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {loading ? (
                      <tr>
                        <td colSpan={5} className="py-12 text-center text-gray-400">
                          <Loader2 size={24} className="animate-spin mx-auto mb-2" />
                          Memuat data...
                        </td>
                      </tr>
                    ) : filteredData.map((admin) => (
                      <tr key={admin.user_id} className="hover:bg-blue-50/30 transition-colors">
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-sm text-white shrink-0">
                              {admin.nama?.charAt(0) || "U"}
                            </div>
                            <div>
                              <div className="text-sm font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                                {admin.nama}
                              </div>
                              <div className="text-[11px] text-gray-500 font-medium flex items-center gap-1 mt-0.5">
                                <Mail size={10} /> {admin.email}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-100 text-sm text-blue-700 font-medium">
                            <Building2 size={14} /> {admin.politeknik?.nama || "-"}
                          </div>
                        </td>
                        <td className="py-4 px-5 text-sm text-gray-500">
                          {admin.updated_at ? new Date(admin.updated_at).toLocaleDateString() : "Baru dibuat"}
                        </td>
                        <td className="py-4 px-5">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${admin.is_active ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-red-50 text-red-600 border border-red-100'}`}>
                            <Shield size={10} /> {admin.is_active ? 'Aktif' : 'Nonaktif'}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => onNavigate("superadmin-campus-admin-edit", { admin })}
                              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Edit Admin"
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
                {!loading && filteredData.length === 0 && (
                  <div className="py-12 text-center">
                    <Users size={32} className="mx-auto text-gray-200 mb-3" />
                    <p className="text-gray-400 text-sm">Tidak ada data admin yang ditemukan.</p>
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
