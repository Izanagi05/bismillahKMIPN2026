import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CheckCircle,
  Key,
  GraduationCap,
  Mail,
  Phone,
  Shield,
  Loader2,
} from "lucide-react";
import { CampusAdminSidebar } from "../../components/layout/CampusAdminSidebar";
import apiClient from "../../services/api/client";
import politeknikService from "../../services/politeknikService";
import kaprodiService from "../../services/kaprodiService";

interface KaprodiEditProps {
  onNavigate: (page: string, data?: any) => void;
  kaprodi?: any;
   kaprodiId?: number | string;
}

export function KaprodiEdit({ onNavigate, kaprodi, kaprodiId }: KaprodiEditProps) {
const [form, setForm] = useState({
  name: "",
  prodi_id: 0,
  email: "",
  phone: "",
  employeeId: "",
  status: "inactive",
});
  const [prodiList, setProdiList] = useState<any[]>([]);
  const [formSuccess, setFormSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const update = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));
  const loadPoliteknik = async (politeknik_id: number) => {
  try {
    const politeknik = await politeknikService.getById(politeknik_id);
    setProdiList(politeknik.prodis || []);
  } catch (err) {
    console.error(err);
  }
};
const queryId = new URLSearchParams(window.location.search).get("id");
const realKaprodiId = kaprodiId || queryId;
useEffect(() => {
  const loadData = async () => {
    try {
      let data = kaprodi;

      const id = kaprodiId || queryId;

      console.log("ID =", id);

      if (!data && id) {
        data = await kaprodiService.getById(id);
      }

      console.log("DATA =", data);

      if (!data) return;

      setForm({
        name: data.nama || "",
        prodi_id:
          data.prodi_id ||
          data.politeknik_prodi?.prodi_id ||
          0,
        email: data.email || "",
        phone: data.no_telp || "",
        employeeId: data.politeknik_prodi_id
          ? String(data.politeknik_prodi_id)
          : "",
        status: data.is_active ? "active" : "inactive",
      });

      if (data.politeknik_id) {
        await loadPoliteknik(data.politeknik_id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  loadData();
}, [kaprodi, kaprodiId]);
  const handleSubmit = async () => {
  if (
    !form.name.trim() ||
    form.prodi_id === 0 ||
    !form.email.trim()
  ) return;

  setSubmitting(true);

  try {
    await apiClient.put(
      `/campus/kaprodi/${realKaprodiId}`,
      {
        nama: form.name,
        email: form.email,
        no_telp: form.phone,
        politeknik_prodi_id: form.prodi_id,
        is_active: form.status === "active",
      }
    );

    setFormSuccess(true);

    setTimeout(() => {
      onNavigate("campus-admin-kaprodi");
    }, 2000);

  } catch (error: any) {
    alert(error.message || "Gagal memperbarui akun Kaprodi");
    setSubmitting(false);
  }
};

  const inputCls =
    "w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors bg-white";

  return (
    <div
      className="flex h-screen bg-gray-50"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <CampusAdminSidebar
        activePage="campus-admin-kaprodi"
        onNavigate={onNavigate}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate("campus-admin-kaprodi")}
              className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
            <div>
              <h1
                className="text-gray-900 font-bold"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "18px",
                }}
              >
                Edit Akun Kaprodi
              </h1>
              <p className="text-gray-400 text-xs">
  Memperbarui data: {kaprodi?.nama || form.name || "-"}
</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate("campus-admin-kaprodi")}
              className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Batal
            </button>
            <button
              onClick={handleSubmit}
              disabled={
                !form.name.trim() ||
                  form.prodi_id === 0 ||
                !form.email.trim() ||
                submitting
              }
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
              <h2
                className="text-xl font-bold text-gray-900"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Data Kaprodi Diperbarui!
              </h2>
              <p className="text-gray-500 text-sm">
                Mengalihkan ke daftar Kaprodi...
              </p>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto space-y-5">
              {/* Identity */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-6 h-6 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white text-xs font-bold">
                    1
                  </div>
                  <h2
                    className="font-bold text-gray-800"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    Identitas Kaprodi
                  </h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Nama Lengkap & Gelar{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <GraduationCap
                        size={16}
                        className="absolute left-3 top-3 text-gray-400"
                      />
                      <input
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors"
                        placeholder="Contoh: Dr. Ir. Budi Santoso, M.T."
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                        Program Studi <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={form.prodi_id}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            prodi_id: Number(e.target.value),
                          }))
                        }
                        className={inputCls}
                      >
                        <option value="">-- Pilih Program Studi --</option>

                        {prodiList.map((prodi) => (
                          <option key={prodi.prodi_id} value={prodi.prodi_id}>
                            {prodi.nama}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                        NIP / ID Pegawai
                      </label>
                      <input
                        value={form.employeeId}
                        onChange={(e) => update("employeeId", e.target.value)}
                        className={inputCls}
                        placeholder="Contoh: 197804252005011003"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-6 h-6 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white text-xs font-bold">
                    2
                  </div>
                  <h2
                    className="font-bold text-gray-800"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    Kontak & Akses Sistem
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Email Akses <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail
                        size={16}
                        className="absolute left-3 top-3 text-gray-400"
                      />
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors"
                        placeholder="kaprodi@kampus.ac.id"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Nomor Telepon / WhatsApp
                    </label>
                    <div className="relative">
                      <Phone
                        size={16}
                        className="absolute left-3 top-3 text-gray-400"
                      />
                      <input
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors"
                        placeholder="+62 8xx-xxxx-xxxx"
                      />
                    </div>
                  </div>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Status Akun
                  </label>
                  <div className="flex gap-3">
                    {["active", "inactive"].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => update("status", s)}
                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium transition-colors ${form.status === s ? (s === "active" ? "border-green-300 bg-green-50 text-green-700" : "border-red-300 bg-red-50 text-red-700") : "border-gray-200 text-gray-500 hover:bg-gray-50"}`}
                      >
                        <Shield size={14} />
                        {s === "active" ? "Aktif" : "Nonaktif"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Password field */}
                <div className="mt-4">
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Key
                      size={16}
                      className="absolute left-3 top-3 text-gray-400"
                    />
                    <input
                      type="password"
                      disabled
                      value="********"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] bg-gray-50 text-gray-500 cursor-not-allowed"
                      placeholder="Password tidak dapat diubah di sini"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                    Password tidak dapat diubah pada saat edit akun.
                  </p>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
                <p className="text-xs text-gray-400">
                  Field bertanda <span className="text-red-500">*</span> wajib
                  diisi.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => onNavigate("campus-admin-kaprodi")}
                    className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={
                      !form.name.trim() ||
                        form.prodi_id === 0 ||
                      !form.email.trim() ||
                      submitting
                    }
                    className="px-6 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#1a3278] transition-colors disabled:opacity-50 shadow-sm flex items-center gap-2"
                  >
                    {submitting && (
                      <Loader2 size={16} className="animate-spin" />
                    )}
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
