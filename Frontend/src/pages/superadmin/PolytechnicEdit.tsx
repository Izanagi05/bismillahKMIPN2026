import { useState } from "react";
import { ArrowLeft, CheckCircle, Building2, MapPin, Globe, Mail, Phone, Loader2 } from "lucide-react";
import { SuperadminSidebar } from "../../components/layout/SuperadminSidebar";
import { politeknikService } from "../../services/politeknikService";

interface PolytechnicEditProps {
  onNavigate: (page: string, data?: any) => void;
  poly: any;
}

const PROVINCES = [
  "DKI Jakarta", "Jawa Barat", "Jawa Tengah", "DI Yogyakarta", "Jawa Timur",
  "Banten", "Bali", "Sumatera Utara", "Sumatera Barat", "Sumatera Selatan",
  "Riau", "Kepulauan Riau", "Kalimantan Timur", "Kalimantan Barat",
  "Sulawesi Selatan", "Sulawesi Utara", "Nusa Tenggara Barat", "Nusa Tenggara Timur",
  "Papua", "Papua Barat", "Maluku",
];

export function PolytechnicEdit({ onNavigate, poly }: PolytechnicEditProps) {
  const [form, setForm] = useState({
    name: poly?.nama || "",
    code: poly?.singkatan || "",
    region: poly?.region || "", 
    address: poly?.address || "",
    website: poly?.website_url || "",
    contactEmail: poly?.email || "",
    contactPhone: poly?.nomor_telepon || "",
    accreditation: poly?.akreditasi || "B",
    status: poly?.status_kemitraan ? "active" : "inactive",
    notes: poly?.notes || "",
  });

  const [formSuccess, setFormSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const update = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async () => {
    if (!form.name.trim()) return;
    setSubmitting(true);
    setFormError("");
    try {
      const payload = {
        nama: form.name,
        singkatan: form.code,
        akreditasi: form.accreditation,
        website_url: form.website,
        email: form.contactEmail,
        nomor_telepon: form.contactPhone,
        status_kemitraan: form.status === "active"
      };

      await politeknikService.update(poly.politeknik_id, payload);

      setFormSuccess(true);
      setTimeout(() => {
        onNavigate("superadmin-polytechnic");
      }, 1500);
    } catch (err: any) {
      setFormError(err.message || "Gagal menyimpan politeknik.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls = "w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors bg-white";

  return (
    <div className="flex h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <SuperadminSidebar activePage="superadmin-polytechnic" onNavigate={onNavigate} sidebarCollapsed={false} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate("superadmin-polytechnic")}
              className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
            <div>
              <h1 className="text-gray-900 font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "18px" }}>
                Edit Data Politeknik
              </h1>
              <p className="text-gray-400 text-xs">
                Memperbarui: {poly?.nama}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => onNavigate("superadmin-polytechnic")} className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors">Batal</button>
            <button
              onClick={handleSubmit}
              disabled={!form.name.trim() || !form.code.trim() || !form.region.trim() || submitting}
              className="px-5 py-2 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#1a3278] transition-colors disabled:opacity-50 shadow-sm flex items-center gap-2"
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
                Data Politeknik Diperbarui!
              </h2>
              <p className="text-gray-500 text-sm">Mengalihkan ke daftar politeknik...</p>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto space-y-5">
              {formError && (
                <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-sm">
                  {formError}
                </div>
              )}

              {/* Identitas */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-6 h-6 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white text-xs font-bold">1</div>
                  <h2 className="font-bold text-gray-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Identitas Institusi</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nama Lengkap Institusi <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <Building2 size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input value={form.name} onChange={(e) => update("name", e.target.value)} className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors" placeholder="Contoh: Politeknik Negeri Jakarta" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Singkatan / Kode <span className="text-red-500">*</span></label>
                      <input value={form.code} onChange={(e) => update("code", e.target.value.toUpperCase())} className={inputCls} placeholder="Contoh: PNJ" maxLength={12} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Akreditasi Institusi</label>
                      <select value={form.accreditation} onChange={(e) => update("accreditation", e.target.value)} className={inputCls}>
                        {["Unggul", "A", "B", "C", "Baik Sekali", "Baik", "Belum Terakreditasi"].map(a => <option key={a} value={a}>{a}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Alamat Lengkap</label>
                    <textarea value={form.address} onChange={(e) => update("address", e.target.value)} rows={2}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] resize-none transition-colors"
                      placeholder="Jl. Nama Jalan No. XX, Kota, Kode Pos"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Catatan Tambahan</label>
                    <textarea value={form.notes} onChange={(e) => update("notes", e.target.value)} rows={2}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] resize-none transition-colors"
                      placeholder="Catatan internal mengenai institusi ini..."
                    />
                  </div>
                </div>
              </div>

              {/* Regional & Status */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-6 h-6 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white text-xs font-bold">2</div>
                  <h2 className="font-bold text-gray-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Wilayah & Status</h2>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Provinsi / Wilayah <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <MapPin size={16} className="absolute left-3 top-3 text-gray-400" />
                      <select value={form.region} onChange={(e) => update("region", e.target.value)} className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] bg-white transition-colors">
                        <option value="" disabled>-- Pilih Provinsi --</option>
                        {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Status Kemitraan</label>
                    <div className="flex gap-2">
                      {[{ val: "active", label: "Aktif" }, { val: "inactive", label: "Nonaktif" }].map(({ val, label }) => (
                        <button key={val} type="button" onClick={() => update("status", val)}
                          className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-colors ${form.status === val ? (val === "active" ? "border-green-300 bg-green-50 text-green-700" : "border-red-300 bg-red-50 text-red-700") : "border-gray-200 text-gray-500 hover:bg-gray-50"}`}
                        >{label}</button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Kontak & Website */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-6 h-6 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white text-xs font-bold">3</div>
                  <h2 className="font-bold text-gray-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Kontak & Website</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Website Resmi</label>
                    <div className="relative">
                      <Globe size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input value={form.website} onChange={(e) => update("website", e.target.value)} className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors" placeholder="https://www.politeknik.ac.id" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email Admin Utama</label>
                      <div className="relative">
                        <Mail size={16} className="absolute left-3 top-3 text-gray-400" />
                        <input type="email" value={form.contactEmail} onChange={(e) => update("contactEmail", e.target.value)} className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors" placeholder="admin@politeknik.ac.id" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Telepon Institusi</label>
                      <div className="relative">
                        <Phone size={16} className="absolute left-3 top-3 text-gray-400" />
                        <input value={form.contactPhone} onChange={(e) => update("contactPhone", e.target.value)} className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors" placeholder="(021) 7890-xxxx" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
                <p className="text-xs text-gray-400">Field bertanda <span className="text-red-500">*</span> wajib diisi.</p>
                <div className="flex gap-3">
                  <button onClick={() => onNavigate("superadmin-polytechnic")} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors">Batal</button>
                  <button
                    onClick={handleSubmit}
                    disabled={!form.name.trim() || !form.code.trim() || !form.region.trim() || submitting}
                    className="px-6 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#1a3278] transition-colors disabled:opacity-50 shadow-sm flex items-center gap-2"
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
