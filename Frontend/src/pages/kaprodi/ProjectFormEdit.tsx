import { useState, useEffect } from "react";
import {
  ArrowLeft,
  CheckCircle,
  ChevronDown,
  Upload,
  Plus,
  X,
} from "lucide-react";
import { KaprodiSidebar } from "../../components/layout/KaprodiSidebar";
import { kategoriService } from "../../services/kategoriService";
import { authService } from "../../services/authService";
import apiClient from "../../services/api/client";
import projectService from "../../services/projectService";

interface ProjectFormProps {
  onNavigate: (page: string, data?: any) => void;
  project?: any;
  projectId?: number | string;
  mode?: "create" | "edit";
}
export function ProjectFormEdit({
  onNavigate,
  project,
  projectId,
}: ProjectFormProps) {
  const [kategoriList, setKategoriList] = useState<any[]>([]);
  const [currentProjectId, setCurrentProjectId] = useState<
    string | number | null
  >(null);

  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    description: "",
    kategori_id: 0,
    tags: [""],
    studentName: "",
    teamMembers: [""],
    supervisorName: "",
    supervisorSpec: "",
    hardware: "",
    software: "",
    mlInfo: "",
    awards: "",
    demoUrl: "",
    docLink: "",
    prototypeLink: "",
    imageUrl: "",
    contactEmail: project?.contact_email || project?.contactEmail || "",
    contactPhone: project?.contact_phone || project?.contactPhone || "",
    location: project?.lokasi_riset || project?.location || "",
  });

  useEffect(() => {
    loadData();
  }, [projectId]);
  const loadData = async () => {
    try {
      const kategori = await kategoriService.getAll();
      setKategoriList(kategori);

      const searchParams = new URLSearchParams(window.location.search);

    const id =
  searchParams.get("id") ||
  projectId ||
  project?.id ||
  project?.project_id;

setCurrentProjectId(id);

      console.log("ID =", id);

      if (!id) {
        if (kategori.length > 0) {
          setForm((f) => ({
            ...f,
            kategori_id: kategori[0].kategori_id,
          }));
        }
        return;
      }

      const detail = await projectService.getById(id);

      console.log("DETAIL =", detail);

      setForm({
        title: detail.judul || "",
        subtitle: detail.subtitle || "",
        description: detail.deskripsi_detail || detail.deskripsi_singkat || "",

        kategori_id: detail.kategori_id || kategori[0]?.kategori_id || 1,

        tags:
          typeof detail.tags === "string"
            ? detail.tags.split(",")
            : detail.tags || [""],

        studentName:
          detail.members?.find((m: any) => m.peran === "Ketua Tim")?.nama || "",

        teamMembers: detail.members
          ?.filter((m: any) => m.peran !== "Ketua Tim")
          .map((m: any) => m.nama) || [""],

        supervisorName: detail.supervisors?.[0]?.nama_dosen || "",

        supervisorSpec: detail.supervisors?.[0]?.spesialisasi || "",

        hardware: detail.hardware_spec || "",
        software: detail.software_spec || "",
        mlInfo: detail.ml_spec || "",
        awards: detail.awards || "",
        demoUrl: detail.demo_url || "",
        docLink: detail.dokumentasi_url || "",
        prototypeLink: detail.repository_url || "",
        imageUrl: detail.thumbnail_url || "",
      });
    } catch (err) {
      console.error(err);
    }
  };

  const [categoryOpen, setCategoryOpen] = useState(false);
  const [demoFile, setDemoFile] = useState<File | null>(null);
  const [formSuccess, setFormSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const update = (key: keyof typeof form, value: string | number) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (publish: boolean) => {
    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.studentName.trim()
    )
      return;

    setSubmitting(true);
    setFormError("");
    try {
      let finalImageUrl = form.imageUrl;
      if (demoFile) {
        finalImageUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(demoFile);
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = (error) => reject(error);
        });
      }

      const payload = {
        kategori_id: form.kategori_id || 1,
        judul: form.title,
        subtitle: form.subtitle,
        deskripsi: form.description,
        tags: form.tags.filter((t) => t.trim()).join(","),
        hardware_spec: form.hardware,
        software_spec: form.software,
        ml_spec: form.mlInfo,
        awards: form.awards,
        teamLeader: form.studentName,
        teamMembers: form.teamMembers.filter((m: string) => m.trim() !== ""),
        supervisorName: form.supervisorName,
        supervisorSpec: form.supervisorSpec,
        thumbnail_url: finalImageUrl || null,
        demo_url: form.demoUrl || null,
        dokumentasi_url: form.docLink || null,
        repository_url: form.prototypeLink || null,
        contactEmail: form.contactEmail || null,
        contactPhone: form.contactPhone || null,
        location: form.location || null,
        is_published: publish
      };

      await apiClient.put(`/projects/${currentProjectId}`, payload);

      setFormSuccess(true);
      setTimeout(() => {
        onNavigate("kaprodi-projects");
      }, 2000);
    } catch (err: any) {
      setFormError(err.message || "Gagal menyimpan proyek.");
    } finally {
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
      <KaprodiSidebar activePage="kaprodi-projects" onNavigate={onNavigate} />
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate("kaprodi-projects")}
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
                Edit Proyek
              </h1>
              <p className="text-gray-400 text-xs">
                Memperbarui: {project?.title || form.title}
              </p>
            </div>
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
                Perubahan Disimpan!
              </h2>
              <p className="text-gray-500 text-sm">
                Mengalihkan ke daftar proyek...
              </p>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto space-y-6">
              {/* ── Section 1: Informasi Umum ── */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-6 h-6 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white text-xs font-bold">
                    1
                  </div>
                  <h2
                    className="font-bold text-gray-800"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    Informasi Umum Proyek
                  </h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Judul Proyek <span className="text-red-500">*</span>
                    </label>
                    <input
                      value={form.title}
                      onChange={(e) => update("title", e.target.value)}
                      className={inputCls}
                      placeholder="Nama proyek inovasi"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Subtitle
                    </label>
                    <input
                      value={form.subtitle}
                      onChange={(e) => update("subtitle", e.target.value)}
                      className={inputCls}
                      placeholder="Subtitle pendek proyek (opsional)"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Deskripsi Proyek <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={form.description}
                      onChange={(e) => update("description", e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] resize-none transition-colors"
                      placeholder="Jelaskan inovasi, keunggulan, dan potensi penerapannya..."
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                        Kategori <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setCategoryOpen(!categoryOpen)}
                          className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-white hover:bg-gray-50 transition-colors"
                        >
                          <span
                            className={
                              form.kategori_id
                                ? "text-gray-800"
                                : "text-gray-400"
                            }
                          >
                            {" "}
                            {kategoriList.find(
                              (k) => k.kategori_id === form.kategori_id,
                            )?.nama || "Pilih kategori"}
                          </span>
                          <ChevronDown
                            size={14}
                            className={`text-gray-400 transition-transform ${categoryOpen ? "rotate-180" : ""}`}
                          />
                        </button>
                        {categoryOpen && (
                          <>
                            <div
                              className="fixed inset-0 z-40"
                              onClick={() => setCategoryOpen(false)}
                            />
                            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-100 rounded-xl shadow-lg py-1.5 z-50 max-h-52 overflow-y-auto">
                              {kategoriList.map((cat) => (
                                <button
                                  key={cat}
                                  onClick={() => {
                                    update("kategori_id", cat.kategori_id);
                                    setCategoryOpen(false);
                                  }}
                                  className={`w-full text-left px-3 py-2 text-sm transition-colors ${form.kategori_id === cat.kategori_id ? "bg-[#1E3A8A]/10 text-[#1E3A8A] font-semibold" : "text-gray-600 hover:bg-gray-50"}`}
                                >
                                  {cat}
                                </button>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Tags
                    </label>
                    <div className="space-y-2">
                      {form.tags.map((tag: string, idx: number) => (
                        <div key={idx} className="flex items-center gap-2">
                          <input
                            value={tag}
                            onChange={(e) => {
                              const newTags = [...form.tags];
                              newTags[idx] = e.target.value;
                              update("tags", newTags as any);
                            }}
                            className={inputCls}
                            placeholder="Contoh: IoT"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const newTags = form.tags.filter(
                                (_: string, i: number) => i !== idx,
                              );
                              update("tags", newTags as any);
                            }}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() =>
                          update("tags", [...form.tags, ""] as any)
                        }
                        className="flex items-center gap-1 text-xs text-[#2563EB] hover:underline"
                      >
                        <Plus size={14} /> Tambah Tag
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Section 2: Spesifikasi Teknis ── */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-6 h-6 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white text-xs font-bold">
                    2
                  </div>
                  <h2
                    className="font-bold text-gray-800"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    Spesifikasi Teknis
                  </h2>
                  <span className="ml-2 text-xs text-gray-400 font-normal">
                    (Opsional namun direkomendasikan)
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Hardware yang Digunakan
                    </label>
                    <input
                      value={form.hardware}
                      onChange={(e) => update("hardware", e.target.value)}
                      className={inputCls}
                      placeholder="Contoh: ESP32, Sensor pH, LoRa"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Software & Platform
                    </label>
                    <input
                      value={form.software}
                      onChange={(e) => update("software", e.target.value)}
                      className={inputCls}
                      placeholder="Contoh: React Native, Node.js, AWS IoT"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Info Machine Learning / AI
                    </label>
                    <input
                      value={form.mlInfo}
                      onChange={(e) => update("mlInfo", e.target.value)}
                      className={inputCls}
                      placeholder="Contoh: LSTM, Akurasi 95.3%, TensorFlow Lite"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Penghargaan / Prestasi
                    </label>
                    <input
                      value={form.awards}
                      onChange={(e) => update("awards", e.target.value)}
                      className={inputCls}
                      placeholder="Contoh: Juara 1 Gemastik 2024"
                    />
                  </div>
                </div>
              </div>

              {/* ── Section 3: Tim & Kontak ── */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-6 h-6 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white text-xs font-bold">
                    3
                  </div>
                  <h2
                    className="font-bold text-gray-800"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    Tim Pengembang & Kontak
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Ketua Tim Mahasiswa{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      value={form.studentName}
                      onChange={(e) => update("studentName", e.target.value)}
                      className={inputCls}
                      placeholder="Nama lengkap ketua tim"
                    />
                  </div>
                  <div className="col-span-2 mt-2">
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Anggota Tim
                    </label>
                    <div className="space-y-2">
                      {form.teamMembers.map((member: string, idx: number) => (
                        <div key={idx} className="flex items-center gap-2">
                          <input
                            value={member}
                            onChange={(e) => {
                              const newMembers = [...form.teamMembers];
                              newMembers[idx] = e.target.value;
                              update("teamMembers", newMembers as any);
                            }}
                            className={inputCls}
                            placeholder="Nama anggota"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const newMembers = form.teamMembers.filter(
                                (_: string, i: number) => i !== idx,
                              );
                              update("teamMembers", newMembers as any);
                            }}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() =>
                          update("teamMembers", [
                            ...form.teamMembers,
                            "",
                          ] as any)
                        }
                        className="flex items-center gap-1 text-xs text-[#2563EB] hover:underline mt-1"
                      >
                        <Plus size={14} /> Tambah Anggota
                      </button>
                    </div>
                  </div>
                  <div className="col-span-2 mt-2">
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Dosen Pembimbing
                    </label>
                    <input
                      value={form.supervisorName}
                      onChange={(e) => update("supervisorName", e.target.value)}
                      className={inputCls}
                      placeholder="Nama Dosen beserta gelar"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Spesialisasi Dosen Pembimbing
                  </label>
                  <input
                    value={form.supervisorSpec}
                    onChange={(e) => update("supervisorSpec", e.target.value)}
                    className={inputCls}
                    placeholder="Contoh: Dosen Teknik Elektronika — Spesialisasi IoT & Embedded Systems"
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Email Kontak Resmi
                    </label>
                    <input
                      type="email"
                      value={form.contactEmail}
                      onChange={(e) => update("contactEmail", e.target.value)}
                      className={inputCls}
                      placeholder="email@kampus.ac.id"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      No. WhatsApp
                    </label>
                    <input
                      value={form.contactPhone}
                      onChange={(e) => update("contactPhone", e.target.value)}
                      className={inputCls}
                      placeholder="+62 8xx-xxxx-xxxx"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Lokasi Riset
                    </label>
                    <input
                      value={form.location}
                      onChange={(e) => update("location", e.target.value)}
                      className={inputCls}
                      placeholder="Contoh: Bandung, Jawa Barat"
                    />
                  </div>
                </div>
              </div>

              {/* ── Section 4: Media & Tautan ── */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-6 h-6 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white text-xs font-bold">
                    4
                  </div>
                  <h2
                    className="font-bold text-gray-800"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    Media & Tautan Publikasi
                  </h2>
                </div>

                {/* Cover Image Upload */}
                <div className="mb-4">
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Foto / Gambar Cover Proyek
                  </label>
                  <label
                    className={`flex items-center gap-4 w-full border-2 border-dashed rounded-xl p-4 cursor-pointer transition-colors ${demoFile ? "border-[#2563EB] bg-blue-50" : "border-gray-200 hover:border-[#2563EB] hover:bg-gray-50"}`}
                  >
                    <input
                      type="file"
                      accept="image/*,video/*"
                      className="hidden"
                      onChange={(e) =>
                        e.target.files && setDemoFile(e.target.files[0])
                      }
                    />
                    <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                      <Upload
                        size={18}
                        className={
                          demoFile ? "text-[#2563EB]" : "text-gray-400"
                        }
                      />
                    </div>
                    <div>
                      <div
                        className={`text-sm font-medium ${demoFile ? "text-[#2563EB]" : "text-gray-600"}`}
                      >
                        {demoFile
                          ? demoFile.name
                          : "Klik untuk upload foto/video demo proyek"}
                      </div>
                      <div className="text-[11px] text-gray-400 mt-0.5">
                        PNG, JPG, MP4, MOV — maks. 50MB
                      </div>
                    </div>
                  </label>
                </div>

                <div className="mb-4">
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Atau masukkan URL Gambar Cover
                  </label>
                  <input
                    value={form.imageUrl}
                    onChange={(e) => update("imageUrl", e.target.value)}
                    className={inputCls}
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Link Video Demo
                    </label>
                    <input
                      value={form.demoUrl}
                      onChange={(e) => update("demoUrl", e.target.value)}
                      className={inputCls}
                      placeholder="https://youtube.com/..."
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Link Dokumentasi / Laporan
                    </label>
                    <input
                      value={form.docLink}
                      onChange={(e) => update("docLink", e.target.value)}
                      className={inputCls}
                      placeholder="https://drive.google.com/..."
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Link Web / App Prototype
                    </label>
                    <input
                      value={form.prototypeLink}
                      onChange={(e) => update("prototypeLink", e.target.value)}
                      className={inputCls}
                      placeholder="https://..."
                    />
                  </div>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="flex items-center justify-between bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
                <p className="text-xs text-gray-400">
                  Semua field bertanda <span className="text-red-500">*</span>{" "}
                  wajib diisi sebelum publikasi.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => onNavigate("kaprodi-projects")}
                    className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    onClick={() => handleSubmit(false)}
                    disabled={!form.title.trim() || !form.studentName.trim()}
                    className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50"
                  >
                    Simpan ke Draft
                  </button>
                  <button
                    onClick={() => handleSubmit(true)}
                    disabled={!form.title.trim() || !form.studentName.trim()}
                    className="px-6 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#1a3278] transition-colors disabled:opacity-50 shadow-sm"
                  >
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
