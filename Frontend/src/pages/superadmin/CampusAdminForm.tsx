import { useState } from "react";
import { ArrowLeft, CheckCircle, Building2, Mail, Key, Shield, User } from "lucide-react";
import { SuperadminSidebar } from "../../components/layout/SuperadminSidebar";

interface CampusAdminFormProps {
  onNavigate: (page: string, data?: any) => void;
  admin?: any;
  mode?: "create" | "edit";
}

const AVAILABLE_CAMPUSES = [
  "Politeknik Negeri Jakarta",
  "Politeknik Elektronika Negeri Surabaya",
  "Politeknik Negeri Bandung",
  "Politeknik Negeri Indramayu",
  "Politeknik Negeri Malang",
  "Politeknik Negeri Semarang",
  "Politeknik Negeri Medan",
  "Politeknik Negeri Padang",
  "Politeknik Negeri Ujung Pandang",
];

export function CampusAdminForm({ onNavigate, admin, mode = "create" }: CampusAdminFormProps) {
  const isEdit = mode === "edit" && admin;

  const [form, setForm] = useState({
    name: isEdit ? admin.name : "",
    campus: isEdit ? admin.campus : "",
    email: isEdit ? admin.email : "",
    phone: isEdit ? (admin.phone || "") : "",
    status: isEdit ? admin.status : "active",
    notes: isEdit ? (admin.notes || "") : "",
  });

  const [formSuccess, setFormSuccess] = useState(false);

  const update = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = () => {
    if (!form.name.trim() || !form.campus || !form.email.trim()) return;
    setFormSuccess(true);
    setTimeout(() => {
      onNavigate("superadmin-campus-admin");
    }, 2000);
  };

  const inputCls = "w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors bg-white";

  return (
    <div className="flex h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <SuperadminSidebar activePage="superadmin-campus-admin" onNavigate={onNavigate} sidebarCollapsed={false} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate("superadmin-campus-admin")}
              className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
            <div>
              <h1 className="text-gray-900 font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "18px" }}>
                {isEdit ? "Edit Akun Campus Admin" : "Buat Akun Campus Admin Baru"}
              </h1>
              <p className="text-gray-400 text-xs">
                {isEdit ? `Memperbarui kredensial: ${admin.name}` : "Buat akun akses untuk Admin Utama sebuah politeknik"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => onNavigate("superadmin-campus-admin")} className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors">Batal</button>
            <button
              onClick={handleSubmit}
              disabled={!form.name.trim() || !form.campus || !form.email.trim()}
              className="px-5 py-2 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#1a3278] transition-colors disabled:opacity-50 shadow-sm"
            >
              {isEdit ? "Simpan Perubahan" : "Buat Akun Admin"}
            </button>
          </div>
        </header>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {formSuccess ? (
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center">
                <CheckCircle size={40} className="text-green-500" />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {isEdit ? "Kredensial Diperbarui!" : "Akun Campus Admin Berhasil Dibuat!"}
              </h2>
              <p className="text-gray-500 text-sm">
                {!isEdit && "Email undangan & password sementara telah dikirimkan."}
                {isEdit && "Data akun telah berhasil disimpan."}
              </p>
              <p className="text-xs text-gray-400">Mengalihkan kembali ke daftar admin...</p>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto space-y-5">

              {/* Identity */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-6 h-6 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white text-xs font-bold">1</div>
                  <h2 className="font-bold text-gray-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Identitas Admin</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nama PIC / Admin <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <User size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input value={form.name} onChange={(e) => update("name", e.target.value)} className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors" placeholder="Contoh: Budi Santoso" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5 flex justify-between items-center">
                      <span>Tautkan ke Institusi Politeknik <span className="text-red-500">*</span></span>
                      <span className="text-[10px] text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md font-bold">1 Akun = 1 Kampus</span>
                    </label>
                    <div className="relative">
                      <Building2 size={16} className="absolute left-3 top-3 text-gray-400" />
                      <select value={form.campus} onChange={(e) => update("campus", e.target.value)} className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] bg-white transition-colors font-medium">
                        <option value="" disabled>-- Pilih Politeknik --</option>
                        {AVAILABLE_CAMPUSES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Catatan</label>
                    <textarea value={form.notes} onChange={(e) => update("notes", e.target.value)} rows={2}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] resize-none transition-colors"
                      placeholder="Catatan internal tentang admin ini..."
                    />
                  </div>
                </div>
              </div>

              {/* Access */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-6 h-6 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white text-xs font-bold">2</div>
                  <h2 className="font-bold text-gray-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Akses & Kredensial</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email Akses Resmi <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors" placeholder="admin@politeknik.ac.id" />
                    </div>
                  </div>

                  {isEdit ? (
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-2">Status Akses</label>
                      <div className="flex gap-3">
                        {[{ val: "active", label: "Akses Terbuka" }, { val: "inactive", label: "Akses Dibekukan" }].map(({ val, label }) => (
                          <button key={val} type="button" onClick={() => update("status", val)}
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium transition-colors ${form.status === val ? (val === "active" ? "border-green-300 bg-green-50 text-green-700" : "border-red-300 bg-red-50 text-red-700") : "border-gray-200 text-gray-500 hover:bg-gray-50"}`}
                          >
                            <Shield size={14} />
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex gap-3">
                      <Key size={16} className="text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-amber-800">Password Sementara Otomatis</div>
                        <div className="text-[11px] text-amber-600 mt-1 leading-relaxed">
                          Setelah akun dibuat, sistem akan men-generate password sementara secara otomatis dan mengirimkannya bersama link aktivasi ke email yang terdaftar. Admin harus mengubah password pada login pertama.
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
                <p className="text-xs text-gray-400">Field bertanda <span className="text-red-500">*</span> wajib diisi.</p>
                <div className="flex gap-3">
                  <button onClick={() => onNavigate("superadmin-campus-admin")} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors">Batal</button>
                  <button
                    onClick={handleSubmit}
                    disabled={!form.name.trim() || !form.campus || !form.email.trim()}
                    className="px-6 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#1a3278] transition-colors disabled:opacity-50 shadow-sm"
                  >
                    {isEdit ? "Simpan Perubahan" : "Buat Akun Admin"}
                  </button>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}
