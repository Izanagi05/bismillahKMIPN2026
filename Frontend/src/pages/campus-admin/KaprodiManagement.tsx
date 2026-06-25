import { useState } from "react";
import {
  Building2, Users, Plus, Search, Edit2, Trash2, Mail, Phone,
  GraduationCap, Shield
} from "lucide-react";
import { CampusAdminSidebar } from "../../components/layout/CampusAdminSidebar";

interface KaprodiManagementProps {
  onNavigate: (page: string, data?: any) => void;
}

const KAPRODI_LIST = [
  { id: 1, name: "Dr. Hendra Wijaya", program: "Teknik Elektronika", email: "hendra.w@polban.ac.id", phone: "+62 811-222-3333", status: "active" },
  { id: 2, name: "Ir. Sari Dewi, M.T.", program: "Teknik Informatika", email: "sari.d@polban.ac.id", phone: "+62 812-333-4444", status: "active" },
  { id: 3, name: "Prof. Bambang S.", program: "Teknik Mesin", email: "bambang.s@polban.ac.id", phone: "+62 813-444-5555", status: "active" },
  { id: 4, name: "Dr. Maria Santi", program: "Akuntansi", email: "maria.s@polban.ac.id", phone: "+62 814-555-6666", status: "inactive" },
  { id: 5, name: "Ir. Ahmad Fauzi", program: "Teknik Sipil", email: "ahmad.f@polban.ac.id", phone: "+62 815-666-7777", status: "active" },
];

export function KaprodiManagement({ onNavigate }: KaprodiManagementProps) {
  const [kaprodiList] = useState(KAPRODI_LIST);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredList = kaprodiList.filter(k =>
    k.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    k.program.toLowerCase().includes(searchQuery.toLowerCase())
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
            onClick={() => onNavigate("campus-admin-kaprodi-form", { mode: "create" })}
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
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <th className="text-left py-3.5 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Nama & Kontak</th>
                      <th className="text-left py-3.5 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Program Studi</th>
                      <th className="text-left py-3.5 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="text-right py-3.5 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredList.map((kaprodi) => (
                      <tr key={kaprodi.id} className="hover:bg-blue-50/30 transition-colors">
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
                              {kaprodi.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                            </div>
                            <div>
                              <div className="text-sm font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{kaprodi.name}</div>
                              <div className="flex items-center gap-3 mt-1 text-[11px] text-gray-500">
                                <span className="flex items-center gap-1"><Mail size={10} /> {kaprodi.email}</span>
                                <span className="flex items-center gap-1"><Phone size={10} /> {kaprodi.phone}</span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gray-50 border border-gray-100 text-sm text-gray-700 font-medium">
                            <GraduationCap size={14} className="text-gray-400" /> {kaprodi.program}
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${kaprodi.status === 'active' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-red-50 text-red-600 border border-red-100'}`}>
                            <Shield size={10} /> {kaprodi.status === 'active' ? 'Aktif' : 'Nonaktif'}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => onNavigate("campus-admin-kaprodi-form", { mode: "edit", kaprodi })}
                              className="p-2 rounded-xl text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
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
              {filteredList.length === 0 && (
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
