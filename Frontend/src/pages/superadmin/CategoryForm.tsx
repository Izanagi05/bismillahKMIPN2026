import { useState } from "react";
import { ArrowLeft, CheckCircle, Tag, Hash, FileText, Globe, AlertCircle } from "lucide-react";
import { SuperadminSidebar } from "../../components/layout/SuperadminSidebar";

interface CategoryFormProps {
  onNavigate: (page: string, data?: any) => void;
  category?: any;
  mode?: "create" | "edit";
}

const ICON_OPTIONS = [
  { label: "🌱 AgriTech", value: "agritech" },
  { label: "💡 IoT", value: "iot" },
  { label: "🏥 HealthTech", value: "health" },
  { label: "📚 EdTech", value: "edtech" },
  { label: "⚙️ Manufaktur", value: "manufacture" },
  { label: "☀️ Energi", value: "energy" },
  { label: "🏙️ Smart City", value: "city" },
  { label: "🌊 Kelautan", value: "ocean" },
  { label: "💻 Teknologi IT", value: "tech-it" },
  { label: "🏗️ Sipil", value: "civil" },
];

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function CategoryForm({ onNavigate, category, mode = "create" }: CategoryFormProps) {
  const isEdit = mode === "edit" && category;

  const [form, setForm] = useState({
    name: isEdit ? category.name : "",
    slug: isEdit ? category.slug : "",
    description: isEdit ? category.description : "",
    longDescription: isEdit ? (category.longDescription || "") : "",
    icon: isEdit ? (category.icon || "") : "",
    status: isEdit ? category.status : "active",
    showInFilter: isEdit ? (category.showInFilter ?? true) : true,
    sortOrder: isEdit ? String(category.sortOrder || "1") : "1",
  });

  const [slugManual, setSlugManual] = useState(isEdit);
  const [formSuccess, setFormSuccess] = useState(false);

  const update = (key: keyof typeof form, value: string | boolean) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleNameChange = (val: string) => {
    update("name", val);
    if (!slugManual) {
      update("slug", toSlug(val));
    }
  };

  const handleSlugChange = (val: string) => {
    setSlugManual(true);
    update("slug", val.toLowerCase().replace(/[^a-z0-9-]/g, ""));
  };

  const handleSubmit = () => {
    if (!form.name.trim() || !form.slug.trim() || !form.description.trim()) return;
    setFormSuccess(true);
    setTimeout(() => {
      onNavigate("superadmin-categories");
    }, 2000);
  };

  const inputCls = "w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors bg-white";

  return (
    <div className="flex h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <SuperadminSidebar activePage="superadmin-categories" onNavigate={onNavigate} sidebarCollapsed={false} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate("superadmin-categories")}
              className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
            <div>
              <h1 className="text-gray-900 font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "18px" }}>
                {isEdit ? "Edit Kategori" : "Tambah Kategori Baru"}
              </h1>
              <p className="text-gray-400 text-xs">
                {isEdit ? `Memperbarui: ${category.name}` : "Buat kategori baru untuk filter proyek di platform publik"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => onNavigate("superadmin-categories")} className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors">
              Batal
            </button>
            <button
              onClick={handleSubmit}
              disabled={!form.name.trim() || !form.slug.trim() || !form.description.trim()}
              className="px-5 py-2 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#1a3278] transition-colors disabled:opacity-50 shadow-sm"
            >
              {isEdit ? "Simpan Perubahan" : "Tambah Kategori"}
            </button>
          </div>
        </header>

        {/* Body */}
        <div data-lenis-prevent="true" className="flex-1 overflow-y-auto" data-lenis-prevent="true p-6">
          {formSuccess ? (
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center">
                <CheckCircle size={40} className="text-green-500" />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {isEdit ? "Kategori Diperbarui!" : "Kategori Berhasil Ditambahkan!"}
              </h2>
              <p className="text-gray-500 text-sm">
                {isEdit ? "Perubahan kategori telah disimpan." : `Kategori "${form.name}" kini tersedia sebagai filter di halaman publik.`}
              </p>
              <p className="text-xs text-gray-400">Mengalihkan ke daftar kategori...</p>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto space-y-5">

              {/* ── Section 1: Identitas Kategori ── */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-6 h-6 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white text-xs font-bold">1</div>
                  <h2 className="font-bold text-gray-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Identitas Kategori</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Nama Kategori <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Tag size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input
                        value={form.name}
                        onChange={(e) => handleNameChange(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors"
                        placeholder="Contoh: IoT & Embedded Systems"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5 flex items-center justify-between">
                      <span>Slug / URL Identifier <span className="text-red-500">*</span></span>
                      {!slugManual && (
                        <span className="text-[10px] text-blue-500 font-medium bg-blue-50 px-2 py-0.5 rounded-md">Auto-generate dari nama</span>
                      )}
                    </label>
                    <div className="relative">
                      <Hash size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input
                        value={form.slug}
                        onChange={(e) => handleSlugChange(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors font-mono"
                        placeholder="iot-embedded-systems"
                      />
                    </div>
                    <p className="text-[11px] text-gray-400 mt-1.5 flex items-center gap-1">
                      <Globe size={11} />
                      Akan digunakan sebagai: <code className="bg-gray-100 px-1 rounded text-gray-600">/explore?category={form.slug || "slug-kategori"}</code>
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Deskripsi Singkat <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={form.description}
                      onChange={(e) => update("description", e.target.value)}
                      rows={2}
                      maxLength={150}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] resize-none transition-colors"
                      placeholder="Deskripsi singkat yang muncul di tooltip filter kategori..."
                    />
                    <p className="text-[11px] text-gray-400 mt-1">{form.description.length}/150 karakter</p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Deskripsi Panjang <span className="text-gray-400 font-normal">(Opsional)</span>
                    </label>
                    <textarea
                      value={form.longDescription}
                      onChange={(e) => update("longDescription", e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] resize-none transition-colors"
                      placeholder="Penjelasan lebih mendetail tentang jenis proyek dalam kategori ini, bisa mencakup sub-tema, teknologi yang relevan, dll."
                    />
                  </div>
                </div>
              </div>

              {/* ── Section 2: Tampilan & Pengaturan ── */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-6 h-6 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white text-xs font-bold">2</div>
                  <h2 className="font-bold text-gray-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Tampilan & Pengaturan Filter</h2>
                </div>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Ikon / Tema</label>
                      <select
                        value={form.icon}
                        onChange={(e) => update("icon", e.target.value)}
                        className={inputCls}
                      >
                        <option value="">-- Pilih Ikon --</option>
                        {ICON_OPTIONS.map(opt => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Urutan Tampil (Sort Order)</label>
                      <input
                        type="number"
                        min="1"
                        value={form.sortOrder}
                        onChange={(e) => update("sortOrder", e.target.value)}
                        className={inputCls}
                        placeholder="1"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-2">Status Kategori</label>
                    <div className="flex gap-3">
                      {[{ val: "active", label: "Aktif — Tampil di Filter Publik" }, { val: "inactive", label: "Nonaktif — Disembunyikan" }].map(({ val, label }) => (
                        <button
                          key={val} type="button"
                          onClick={() => update("status", val)}
                          className={`flex-1 py-2.5 px-3 rounded-xl border text-sm font-medium transition-colors text-left ${form.status === val
                            ? (val === "active" ? "border-green-300 bg-green-50 text-green-700" : "border-red-300 bg-red-50 text-red-700")
                            : "border-gray-200 text-gray-500 hover:bg-gray-50"}`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Toggle: show in filter */}
                  <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-100">
                    <div>
                      <div className="text-sm font-semibold text-gray-700">Tampilkan di Filter Eksplorasi</div>
                      <div className="text-xs text-gray-400 mt-0.5">Jika dinonaktifkan, kategori tidak muncul sebagai pilihan filter di halaman eksplorasi publik.</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => update("showInFilter", !form.showInFilter)}
                      className={`relative w-11 h-6 rounded-full transition-colors ${form.showInFilter ? "bg-[#1E3A8A]" : "bg-gray-300"}`}
                    >
                      <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${form.showInFilter ? "translate-x-5" : "translate-x-0.5"}`} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Info Banner */}
              <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
                <AlertCircle size={16} className="text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-blue-800">Catatan untuk Kaprodi</div>
                  <div className="text-[11px] text-blue-600 mt-0.5 leading-relaxed">
                    Kategori yang aktif akan muncul sebagai pilihan saat Kepala Program Studi mempublikasikan proyek. Pastikan nama kategori jelas dan sesuai dengan bidang keilmuan yang ada di politeknik.
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
                <p className="text-xs text-gray-400">Field bertanda <span className="text-red-500">*</span> wajib diisi.</p>
                <div className="flex gap-3">
                  <button onClick={() => onNavigate("superadmin-categories")} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors">
                    Batal
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={!form.name.trim() || !form.slug.trim() || !form.description.trim()}
                    className="px-6 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#1a3278] transition-colors disabled:opacity-50 shadow-sm"
                  >
                    {isEdit ? "Simpan Perubahan" : "Tambah Kategori"}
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
