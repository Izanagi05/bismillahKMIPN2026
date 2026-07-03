import { useState } from "react";
import { User, Mail, GraduationCap, Phone, Key, Shield, CheckCircle, Save, AlertCircle } from "lucide-react";
import { KaprodiSidebar } from "../../components/layout/KaprodiSidebar";
import { authService } from "../../services/authService";
import apiClient from "../../services/api/client";
import { InlineSpinner } from "../../components/ui/LoadingComponents";

interface KaprodiSettingsProps {
  onNavigate: (page: string, data?: any) => void;
}

export function KaprodiSettings({ onNavigate }: KaprodiSettingsProps) {
  const user = authService.getCurrentUser();

  const [form, setForm] = useState({
    name: user?.nama || "",
    email: user?.email || "",
    program: user?.prodi_name || "",
    phone: user?.no_telp || "",
    employeeId: "197804252005011003",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [formSuccess, setFormSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const update = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async () => {
    if (form.newPassword && form.newPassword !== form.confirmPassword) {
      alert("Password baru dan konfirmasi tidak cocok!");
      return;
    }

    setSubmitting(true);
    setErrorMessage("");
    setFormSuccess(false);
    try {
      const response = await apiClient.put<any>("/user/profile", {
        nama: form.name,
        email: form.email,
        no_telp: form.phone,
        current_password: form.currentPassword || null,
        new_password: form.newPassword || null,
      });

      authService.updateUser(response);
      setFormSuccess(true);
      setForm(f => ({ ...f, currentPassword: "", newPassword: "", confirmPassword: "" }));
      setTimeout(() => {
        setFormSuccess(false);
      }, 5000);
    } catch (err: any) {
      setErrorMessage(err.message || "Gagal memperbarui profil.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls = "w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors bg-white";

  return (
    <div className="flex h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <KaprodiSidebar activePage="kaprodi-settings" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-gray-900 font-bold text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Pengaturan Profil
            </h1>
            <p className="text-gray-400 text-xs mt-0.5">Kelola informasi kontak dan pengaturan keamanan akun Anda</p>
          </div>
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="flex items-center gap-2 px-5 py-2 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#1a3278] shadow-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? <InlineSpinner /> : <Save size={16} />}
            {submitting ? "Menyimpan..." : "Simpan Perubahan"}
          </button>
        </header>

        {/* Body */}
        <div data-lenis-prevent="true" className="flex-1 overflow-y-auto p-6">
          <div className="max-w-3xl mx-auto space-y-6">

            {errorMessage && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                <AlertCircle size={20} className="text-red-500 shrink-0" />
                <div>
                  <div className="text-sm font-bold text-red-800">Gagal Memperbarui Profil</div>
                  <div className="text-xs text-red-600 mt-0.5">{errorMessage}</div>
                </div>
              </div>
            )}

            {formSuccess && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
                <CheckCircle size={20} className="text-green-500 shrink-0" />
                <div>
                  <div className="text-sm font-bold text-green-800">Profil Berhasil Diperbarui</div>
                  <div className="text-xs text-green-600 mt-0.5">Perubahan profil dan pengaturan keamanan Anda telah disimpan.</div>
                </div>
              </div>
            )}

            {/* Profile Information */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                  <User size={18} />
                </div>
                <h2 className="text-base font-bold text-gray-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Informasi Dasar</h2>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nama Lengkap & Gelar</label>
                    <div className="relative">
                      <GraduationCap size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input value={form.name} onChange={(e) => update("name", e.target.value)} className={inputCls} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Program Studi</label>
                    <div className="relative">
                      <Shield size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input value={form.program} disabled className={`${inputCls} bg-gray-50 text-gray-500 cursor-not-allowed`} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email Akses Resmi</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input value={form.email} onChange={(e) => update("email", e.target.value)} type="email" className={inputCls} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nomor Telepon / WhatsApp</label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input value={form.phone} onChange={(e) => update("phone", e.target.value)} className={inputCls} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Password Management */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-amber-600">
                  <Key size={18} />
                </div>
                <h2 className="text-base font-bold text-gray-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Keamanan Akun</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Password Saat Ini</label>
                  <div className="relative">
                    <Key size={16} className="absolute left-3 top-3 text-gray-400" />
                    <input type="password" value={form.currentPassword} onChange={(e) => update("currentPassword", e.target.value)} placeholder="Masukkan password saat ini" className={inputCls} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Password Baru</label>
                    <div className="relative">
                      <Key size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input type="password" value={form.newPassword} onChange={(e) => update("newPassword", e.target.value)} placeholder="Buat password baru" className={inputCls} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Konfirmasi Password Baru</label>
                    <div className="relative">
                      <Key size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input type="password" value={form.confirmPassword} onChange={(e) => update("confirmPassword", e.target.value)} placeholder="Ketik ulang password baru" className={inputCls} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
