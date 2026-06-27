import { useState, useEffect, useRef } from "react";
import { ArrowLeft, CheckCircle, Building2, Mail, Key, Shield, User, Loader2, ChevronDown, Phone } from "lucide-react";
import { SuperadminSidebar } from "../../components/layout/SuperadminSidebar";
import apiClient from "../../services/api/client";

interface CampusAdminEditProps {
  onNavigate: (page: string, data?: any) => void;
  admin: any;
}

export function CampusAdminEdit({ onNavigate, admin }: CampusAdminEditProps) {
  const [form, setForm] = useState({
    name: admin?.nama || "",
    campusId: admin?.politeknik_id || "",
    email: admin?.email || "",
    phone: admin?.no_telp || "",
    status: admin?.is_active ? "active" : "inactive",
    notes: "",
    password: ""
  });

  const [formSuccess, setFormSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [campuses, setCampuses] = useState<any[]>([]);
  const [loadingCampuses, setLoadingCampuses] = useState(true);
  const [isCampusDropdownOpen, setIsCampusDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCampusDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    apiClient.get('/politeknik')
      .then((res: any) => setCampuses(res))
      .catch(console.error)
      .finally(() => setLoadingCampuses(false));
  }, []);

  const update = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.campusId || !form.email.trim() || !form.phone.trim()) return;
    
    setSubmitting(true);
    try {
      const payload = {
        nama: form.name,
        email: form.email,
        no_telp: form.phone,
        politeknik_id: form.campusId,
        is_active: form.status === 'active' ? 1 : 0,
        ...(form.password ? { password: form.password } : {})
      };

      await apiClient.put(`/superadmin/campus-admin/${admin.user_id}`, payload);

      setFormSuccess(true);
      setTimeout(() => {
        onNavigate("superadmin-campus-admin");
      }, 2000);
    } catch (error: any) {
      alert(error.message || "Terjadi kesalahan");
      setSubmitting(false);
    }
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
                Edit Akun Campus Admin
              </h1>
              <p className="text-gray-400 text-xs">
                Memperbarui kredensial: {admin?.nama}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => onNavigate("superadmin-campus-admin")} className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors">Batal</button>
            <button
              onClick={handleSubmit}
              disabled={!form.name.trim() || !form.campusId || !form.email.trim() || submitting}
              className="px-5 py-2 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#1a3278] transition-colors disabled:opacity-50 flex items-center gap-2 shadow-sm"
            >
              {submitting && <Loader2 size={16} className="animate-spin" />}
              Simpan Perubahan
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
                Kredensial Diperbarui!
              </h2>
              <p className="text-gray-500 text-sm">
                Data akun telah berhasil disimpan.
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
                    <div className="relative" ref={dropdownRef}>
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        <Building2 size={16} />
                      </div>
                      <div 
                        onClick={() => !loadingCampuses && setIsCampusDropdownOpen(!isCampusDropdownOpen)}
                        className={`w-full pl-10 pr-10 py-2.5 rounded-xl border border-gray-200 text-sm bg-white cursor-pointer transition-colors flex items-center justify-between ${loadingCampuses ? 'opacity-50 cursor-not-allowed' : 'hover:border-[#2563EB]'}`}
                      >
                        <span className={form.campusId ? "text-gray-900" : "text-gray-400"}>
                          {loadingCampuses ? "Memuat..." : (
                            form.campusId ? campuses.find(c => c.politeknik_id == form.campusId)?.nama : "Pilih politeknik..."
                          )}
                        </span>
                        <ChevronDown size={16} className={`text-gray-400 transition-transform ${isCampusDropdownOpen ? "rotate-180" : ""}`} />
                      </div>
                      {isCampusDropdownOpen && (
                        <div className="absolute z-50 mt-2 w-full bg-white border border-gray-100 rounded-xl shadow-lg max-h-60 overflow-y-auto overflow-x-hidden">
                          {campuses.map(c => (
                            <div
                              key={c.politeknik_id}
                              onClick={() => {
                                update("campusId", c.politeknik_id);
                                setIsCampusDropdownOpen(false);
                              }}
                              className={`px-4 py-2.5 text-sm cursor-pointer transition-colors ${form.campusId == c.politeknik_id ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-50'}`}
                            >
                              {c.nama}
                            </div>
                          ))}
                        </div>
                      )}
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

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nomor Telepon (WhatsApp) <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input type="text" value={form.phone} onChange={(e) => update("phone", e.target.value)} className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors" placeholder="+62 812 3456 7890" />
                    </div>
                  </div>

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
                    <div className="mt-4">
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Ganti Password</label>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                          <Key size={16} />
                        </div>
                        <input
                          type="password"
                          disabled
                          value="********"
                          className={`${inputCls} pl-10 bg-gray-50 text-gray-500 cursor-not-allowed`}
                          placeholder="Password tidak dapat diubah di sini"
                        />
                      </div>
                      <p className="text-xs text-gray-400 mt-2">Password tidak dapat diubah pada saat edit akun.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
                <p className="text-xs text-gray-400">Field bertanda <span className="text-red-500">*</span> wajib diisi.</p>
                <div className="flex gap-3">
                  <button onClick={() => onNavigate("superadmin-campus-admin")} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors">Batal</button>
                  <button
                    onClick={handleSubmit}
                    disabled={!form.name.trim() || !form.campusId || !form.email.trim() || !form.phone.trim() || submitting}
                    className="px-6 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#1a3278] transition-colors disabled:opacity-50 flex items-center gap-2 shadow-sm"
                  >
                    {submitting && <Loader2 size={16} className="animate-spin" />}
                    Simpan Perubahan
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
