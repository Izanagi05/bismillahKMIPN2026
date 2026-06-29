import { useState, useEffect } from "react";
import {
  ArrowLeft,
  MessageSquare,
  Briefcase,
  ChevronRight,
  CheckCircle,
  Building2,
  User,
  Mail,
  Phone,
  Calendar,
  Search,
  Filter,
  Lightbulb,
  Globe,
  LayoutDashboard,
  BookOpen,
  Clock,
  FileText,
  X,
} from "lucide-react";
import { KaprodiSidebar } from "../../components/layout/KaprodiSidebar";

interface InterestFormProps {
  onNavigate: (page: string, data?: any) => void;
}

const INQUIRIES = [
  {
    id: 1,
    from: "PT. Agro Nusantara",
    contact: "Bpk. Hendra Kusuma",
    email: "hendra@agronusantara.co.id",
    phone: "+62 812-3456-7890",
    project: "AquaMonitor IoT",
    type: "Kolaborasi Produksi",
    message:
      "Kami tertarik untuk mengimplementasikan sistem ini di tambak kami yang memiliki 50 kolam. Apakah bisa disesuaikan untuk skala besar?",
    time: "1 jam lalu",
    status: "new",
  },
  {
    id: 2,
    from: "UD. Mitra Sejahtera",
    contact: "Ibu. Dewi Lestari",
    email: "dewi@mitrasejahtera.com",
    phone: "+62 821-9876-5432",
    project: "AquaMonitor IoT",
    type: "Pembelian Hak Cipta",
    message:
      "Perusahaan kami ingin membeli lisensi untuk mendistribusikan produk ini di wilayah Kalimantan.",
    time: "5 jam lalu",
    status: "new",
  },
  {
    id: 3,
    from: "Dinas Pertanian Jabar",
    contact: "Bpk. Susanto",
    email: "susanto@disperta.jabar.go.id",
    phone: "+62 897-1234-5678",
    project: "CropScan AI v2",
    type: "Pilot Project",
    message:
      "Kami ingin melaksanakan uji coba skala besar di 10 kecamatan pada musim tanam padi Juni 2024.",
    time: "1 hari lalu",
    status: "replied",
  },
];

const REQUIREMENT_DRAFTS = [
  {
    id: 101,
    company: "PT. Tekno Medika",
    industry: "Kesehatan / Alat Medis",
    problemStatement:
      "Kami membutuhkan sistem antrian rumah sakit yang bisa memprediksi waktu tunggu berdasarkan rekam medis pasien secara real-time.",
    suggestedSolution:
      "Aplikasi berbasis web dengan integrasi IoT untuk sensor kehadiran pasien dan algoritma machine learning (Regresi/Time-Series) untuk estimasi waktu.",
    time: "2 jam lalu",
    status: "new",
    source: "VokaAI Fallback",
  },
  {
    id: 102,
    company: "CV. Logistik Lancar",
    industry: "Transportasi & Logistik",
    problemStatement:
      "Sering terjadi keterlambatan pengiriman karena rute kurir yang tidak optimal dan kondisi lalu lintas yang tidak terprediksi.",
    suggestedSolution:
      "Sistem optimasi rute dinamis menggunakan algoritma ant colony atau genetik yang terintegrasi dengan Google Maps API.",
    time: "1 hari lalu",
    status: "converted",
    source: "VokaAI Fallback",
  },
];

export function InterestForm({ onNavigate }: InterestFormProps) {
  const [activeTab, setActiveTab] = useState<"inquiries" | "requirements">(
    "inquiries",
  );

  // States for Inquiries
  const [replyType, setReplyType] = useState("manual");
  const [sendingReply, setSendingReply] = useState(false);
  const [inquiries, setInquiries] = useState<any[]>(INQUIRIES);
  const [selectedInquiry, setSelectedInquiry] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch("http://localhost:8000/api/project-inquiries")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          const mapped = data.data.map((d: any) => ({
            id: d.inquiry_id,
            from: d.instansi || "Individu / Umum",
            contact: d.nama_pengirim,
            email: d.email_pengirim,
            phone: d.nomor_telepon_pengirim,
            project: d.project ? d.project.judul : "Proyek Tidak Diketahui",
            type: "Kolaborasi / Minat Proyek",
            message: d.pesan,
            time: new Date(d.created_at).toLocaleDateString("id-ID"),
            status: d.status.toLowerCase() === "new" ? "new" : "read",
            originalData: d,
          }));
          setInquiries(mapped);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleOpenInquiry = async (inq: any) => {
    setSelectedInquiry(inq);

    if (inq.status === "new") {
      // Optimistic update
      setInquiries((prev) =>
        prev.map((i) => (i.id === inq.id ? { ...i, status: "read" } : i)),
      );

      try {
        const payload = {
          project_id: inq.originalData.project_id,
          nama_pengirim: inq.originalData.nama_pengirim,
          email_pengirim: inq.originalData.email_pengirim,
          nomor_telepon_pengirim: inq.originalData.nomor_telepon_pengirim,
          instansi: inq.originalData.instansi,
          pesan: inq.originalData.pesan,
          status: "Read",
        };
        await fetch(
          `http://localhost:8000/api/project-inquiries/update/${inq.id}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          },
        );
      } catch (e) {
        console.error("Gagal update status", e);
      }
    }
  };

  const [replyText, setReplyText] = useState("");
  const [inquirySuccess, setInquirySuccess] = useState(false);

  // States for Requirements
  const [selectedDraft, setSelectedDraft] = useState<
    (typeof REQUIREMENT_DRAFTS)[0] | null
  >(null);
  const [convertSuccess, setConvertSuccess] = useState(false);

  const newInquiriesCount = inquiries.filter((i) => i.status === "new").length;
  const newDraftsCount = REQUIREMENT_DRAFTS.filter(
    (d) => d.status === "new",
  ).length;

  const handleReplyInquiry = async () => {
    if (!selectedInquiry) return;

    if (replyType === "manual" && !replyText.trim()) {
      alert("Pesan balasan wajib diisi");
      return;
    }

    try {
      setSendingReply(true);

      const response = await fetch(
        "http://localhost:8000/api/project-inquiries/reply",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            inquiry_id: selectedInquiry.id,
            tipe: replyType,
            reply_message: replyType === "manual" ? replyText : null,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Gagal mengirim balasan");
      }

      setInquirySuccess(true);

      setTimeout(() => {
        setInquirySuccess(false);
        setSelectedInquiry(null);
        setReplyText("");
        setReplyType("manual");
      }, 2000);
    } catch (err: any) {
      alert(err.message || "Terjadi kesalahan");
    } finally {
      setSendingReply(false);
    }
  };

  const handleConvertDraft = () => {
    setConvertSuccess(true);
    setTimeout(() => {
      setConvertSuccess(false);
      setSelectedDraft(null);
    }, 2000);
  };

  return (
    <div
      className="flex h-screen bg-gray-50"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <KaprodiSidebar
        activePage="kaprodi-interest"
        onNavigate={onNavigate}
        badgeCount={newInquiriesCount + newDraftsCount}
      />

      {/* ── Main Content ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            {/* <button
              onClick={() => onNavigate("kaprodi")}
              className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            >
              <ArrowLeft size={18} />
            </button> */}
            <div>
              <h1
                className="text-gray-900 font-bold"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "18px",
                }}
              >
                Formulir Minat & Kebutuhan
              </h1>
              <p className="text-gray-400 text-xs">
                Kelola pertanyaan proyek dan draft kebutuhan industri
              </p>
            </div>
          </div>
        </header>

        {/* Tabs */}
        <div className="bg-white px-6 pt-3 border-b border-gray-100 flex items-center gap-6 shrink-0">
          <button
            onClick={() => setActiveTab("inquiries")}
            className={`pb-3 text-sm font-semibold transition-colors border-b-2 ${
              activeTab === "inquiries"
                ? "border-[#1E3A8A] text-[#1E3A8A]"
                : "border-transparent text-gray-400 hover:text-gray-600"
            }`}
          >
            Minat Proyek
            {newInquiriesCount > 0 && (
              <span className="ml-2 px-1.5 py-0.5 rounded-md bg-blue-50 text-blue-600 text-[10px]">
                {newInquiriesCount} Baru
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab("requirements")}
            className={`pb-3 text-sm font-semibold transition-colors border-b-2 ${
              activeTab === "requirements"
                ? "border-[#1E3A8A] text-[#1E3A8A]"
                : "border-transparent text-gray-400 hover:text-gray-600"
            }`}
          >
            Draft Kebutuhan Industri
            {newDraftsCount > 0 && (
              <span className="ml-2 px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-600 text-[10px]">
                {newDraftsCount} Baru
              </span>
            )}
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto">
            {activeTab === "inquiries" && (
              <div className="space-y-4">
                {loading ? (
                  <div className="text-center p-6 text-gray-500">
                    Memuat formulir minat...
                  </div>
                ) : inquiries.length === 0 ? (
                  <div className="text-center p-6 text-gray-500 bg-white rounded-2xl border border-gray-100">
                    Belum ada minat proyek yang masuk.
                  </div>
                ) : (
                  inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="bg-white p-5 rounded-2xl border border-gray-100 hover:border-blue-100 transition-colors group flex gap-4 cursor-pointer"
                      onClick={() => handleOpenInquiry(inq)}
                    >
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${inq.status === "new" ? "bg-blue-50 text-blue-600" : "bg-gray-50 text-gray-400"}`}
                      >
                        <Building2 size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <div>
                            <h3
                              className="font-bold text-gray-900"
                              style={{
                                fontFamily: "'Plus Jakarta Sans', sans-serif",
                              }}
                            >
                              {inq.from}
                            </h3>
                            <div className="text-xs text-gray-500">
                              {inq.contact} · {inq.type}
                            </div>
                          </div>
                          <span className="text-[11px] text-gray-400 flex items-center gap-1">
                            <Clock size={12} /> {inq.time}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-2 mt-2">
                          {inq.message}
                        </p>
                        <div className="mt-3 flex items-center gap-2">
                          <span className="text-[10px] px-2 py-1 rounded-md bg-gray-50 text-gray-500 border border-gray-100">
                            Proyek: <b>{inq.project}</b>
                          </span>
                          {inq.status === "new" && (
                            <span className="text-[10px] px-2 py-1 rounded-md bg-blue-50 text-blue-600 font-semibold border border-blue-100">
                              Baru
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center">
                        <ChevronRight
                          size={20}
                          className="text-gray-300 group-hover:text-[#1E3A8A] transition-colors"
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === "requirements" && (
              <div className="space-y-4">
                {REQUIREMENT_DRAFTS.map((draft) => (
                  <div
                    key={draft.id}
                    className="bg-white p-5 rounded-2xl border border-gray-100 hover:border-amber-100 transition-colors group flex gap-4 cursor-pointer"
                    onClick={() => setSelectedDraft(draft)}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${draft.status === "new" ? "bg-amber-50 text-amber-600" : "bg-gray-50 text-gray-400"}`}
                    >
                      <Lightbulb size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <div>
                          <h3
                            className="font-bold text-gray-900"
                            style={{
                              fontFamily: "'Plus Jakarta Sans', sans-serif",
                            }}
                          >
                            {draft.company}
                          </h3>
                          <div className="text-xs text-gray-500">
                            {draft.industry}
                          </div>
                        </div>
                        <span className="text-[11px] text-gray-400 flex items-center gap-1">
                          <Clock size={12} /> {draft.time}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2 mt-2 font-medium">
                        "{draft.problemStatement}"
                      </p>
                      <div className="mt-3 flex items-center gap-2">
                        <span className="text-[10px] px-2 py-1 rounded-md bg-purple-50 text-purple-600 border border-purple-100 flex items-center gap-1">
                          <MessageSquare size={10} /> {draft.source}
                        </span>
                        {draft.status === "new" ? (
                          <span className="text-[10px] px-2 py-1 rounded-md bg-amber-50 text-amber-600 font-semibold border border-amber-100">
                            Menunggu Konversi
                          </span>
                        ) : (
                          <span className="text-[10px] px-2 py-1 rounded-md bg-green-50 text-green-600 font-semibold border border-green-100 flex items-center gap-1">
                            <CheckCircle size={10} /> Dikonversi ke Draft TA
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <ChevronRight
                        size={20}
                        className="text-gray-300 group-hover:text-amber-500 transition-colors"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Modals ── */}

      {/* Inquiry Detail Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">
            {inquirySuccess ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-4">
                  <CheckCircle size={32} className="text-green-500" />
                </div>
                <h3
                  className="font-bold text-gray-900 text-lg mb-2"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Pesan Terkirim!
                </h3>
                <p className="text-sm text-gray-500">
                  Balasan Anda telah dikirim ke email perwakilan perusahaan.
                </p>
              </div>
            ) : (
              <>
                <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                  <h3
                    className="font-bold text-gray-900"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    Detail Formulir Minat
                  </h3>
                  <button
                    onClick={() => setSelectedInquiry(null)}
                    className="p-2 text-gray-400 hover:bg-gray-100 rounded-xl transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-5">
                  <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 mb-6">
                    <div
                      className="font-bold text-gray-900 mb-4"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      Informasi Kontak
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm">
                        <Building2 size={16} className="text-gray-400" />{" "}
                        <span className="text-gray-700">
                          {selectedInquiry.from}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <User size={16} className="text-gray-400" />{" "}
                        <span className="text-gray-700">
                          {selectedInquiry.contact}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Mail size={16} className="text-gray-400" />{" "}
                        <span className="text-gray-700">
                          {selectedInquiry.email}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Phone size={16} className="text-gray-400" />{" "}
                        <span className="text-gray-700">
                          {selectedInquiry.phone}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                      Terkait Proyek
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 text-sm font-medium border border-blue-100">
                      <BookOpen size={14} /> {selectedInquiry.project}
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                      Pesan / Tujuan
                    </div>
                    <div className="bg-white border border-gray-200 rounded-xl p-4 text-sm text-gray-700 leading-relaxed">
                      "{selectedInquiry.message}"
                    </div>
                  </div>

                  <div>
                    <select
                      value={replyType}
                      onChange={(e) => setReplyType(e.target.value)}
                      className="w-full mb-3 px-3 py-3 rounded-xl border border-gray-200 text-sm"
                    >
                      <option value="manual">Manual</option>

                      <option value="project_available">
                        Template - Project Available
                      </option>

                      <option value="project_collaboration">
                        Template - Kolaborasi
                      </option>

                      <option value="project_demo">Template - Demo</option>
                    </select>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                      Balas via Sistem
                    </div>
                    {replyType === "manual" && (
                      <textarea
                        rows={4}
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        className="w-full px-3 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] resize-none transition-colors"
                        placeholder={`Tulis balasan untuk ${selectedInquiry.contact}...`}
                      />
                    )}
                  </div>
                </div>

                <div className="p-5 border-t border-gray-100 bg-white">
                  <button
                    onClick={handleReplyInquiry}
                    disabled={
                      sendingReply ||
                      (replyType === "manual" && !replyText.trim())
                    }
                    className="
w-full py-3 rounded-xl
bg-[#1E3A8A] text-white text-sm font-semibold
hover:bg-[#1a3278]
disabled:opacity-50
disabled:cursor-not-allowed
transition-colors
flex justify-center items-center gap-2
"
                  >
                    <Mail size={16} /> Kirim Balasan
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Requirement Draft Detail Modal */}
      {selectedDraft && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">
            {convertSuccess ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-4">
                  <CheckCircle size={32} className="text-green-500" />
                </div>
                <h3
                  className="font-bold text-gray-900 text-lg mb-2"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Berhasil Dikonversi!
                </h3>
                <p className="text-sm text-gray-500">
                  Kebutuhan industri telah dikonversi menjadi Draft TA/PBL untuk
                  ditawarkan ke mahasiswa.
                </p>
              </div>
            ) : (
              <>
                <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-amber-50">
                  <div>
                    <h3
                      className="font-bold text-amber-900"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      Review Kebutuhan Industri
                    </h3>
                    <p className="text-[10px] text-amber-700 mt-0.5">
                      Sumber: {selectedDraft.source}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedDraft(null)}
                    className="p-2 text-amber-500 hover:bg-amber-100 rounded-xl transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-5">
                  <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 mb-6">
                    <div
                      className="font-bold text-gray-900 mb-2"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      Identitas Perusahaan
                    </div>
                    <div className="text-sm text-gray-700 font-medium">
                      {selectedDraft.company}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {selectedDraft.industry}
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                      <Briefcase size={12} /> Pernyataan Masalah
                    </div>
                    <div className="bg-red-50/50 border border-red-100 rounded-xl p-4 text-sm text-red-900 leading-relaxed">
                      {selectedDraft.problemStatement}
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                      <Lightbulb size={12} /> Saran Solusi / Potensi TA
                    </div>
                    <div className="bg-green-50/50 border border-green-100 rounded-xl p-4 text-sm text-green-900 leading-relaxed">
                      {selectedDraft.suggestedSolution}
                    </div>
                  </div>

                  {selectedDraft.status === "new" && (
                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-800">
                      <strong className="block mb-1">Aksi Kaprodi:</strong>
                      Konversi kebutuhan ini menjadi draft topik Tugas Akhir
                      (TA) atau Project-Based Learning (PBL) agar mahasiswa
                      dapat mengembangkannya.
                    </div>
                  )}
                </div>

                <div className="p-5 border-t border-gray-100 bg-white">
                  {selectedDraft.status === "new" ? (
                    <button
                      onClick={handleConvertDraft}
                      className="w-full py-3 rounded-xl bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600 transition-colors flex justify-center items-center gap-2 shadow-sm"
                    >
                      <FileText size={16} /> Konversi Jadi Draft TA/PBL
                    </button>
                  ) : (
                    <button
                      disabled
                      className="w-full py-3 rounded-xl bg-gray-100 text-gray-400 text-sm font-semibold flex justify-center items-center gap-2 cursor-not-allowed"
                    >
                      <CheckCircle size={16} /> Telah Dikonversi
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
