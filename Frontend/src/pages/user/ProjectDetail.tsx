import { useState } from "react";
import {
  ArrowLeft, Star, Eye, Share2, BookmarkPlus, ExternalLink,
  MessageSquare, User, GraduationCap, Building2, Tag, Cpu,
  CheckCircle, ChevronRight, Play, Download, Globe,
  Award, Users, Clock, Sparkles, Phone, Mail, MapPin
} from "lucide-react";

interface ProjectDetailProps {
  onNavigate: (page: string, data?: any) => void;
  project?: any;
}

const TRL_INFO = [
  { level: 1, name: "Prinsip Dasar", desc: "Prinsip dasar teknologi telah diamati dan dilaporkan" },
  { level: 2, name: "Konsep Teknologi", desc: "Formulasi konsep teknologi dan/atau aplikasi" },
  { level: 3, name: "Bukti Konsep", desc: "Fungsi kritis analitis dan eksperimental telah terbukti" },
  { level: 4, name: "Validasi Lab", desc: "Komponen teknologi telah divalidasi di laboratorium" },
  { level: 5, name: "Validasi Lingkungan", desc: "Komponen telah divalidasi di lingkungan relevan" },
  { level: 6, name: "Demo Prototipe", desc: "Demo sistem atau subsistem di lingkungan relevan" },
  { level: 7, name: "Demo Sistem", desc: "Demo sistem prototipe di lingkungan operasional" },
  { level: 8, name: "Sistem Lengkap", desc: "Sistem lengkap dan terverifikasi melalui uji coba" },
  { level: 9, name: "Sistem Teruji", desc: "Sistem teruji sukses di lingkungan operasional" },
];

const RELATED_PROJECTS = [
  { id: 7, title: "PineaPeel Pro", category: "Manufaktur", campus: "Polniktek Lampung", trl: 6, image: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=200&h=130&fit=crop" },
  { id: 8, title: "FloodSense EWS", category: "Lingkungan", campus: "Politeknik Negeri Jakarta", trl: 5, image: "https://images.unsplash.com/photo-1547683905-f686c993aae5?w=200&h=130&fit=crop" },
  { id: 11, title: "EduTrack LMS Vokasi", category: "EdTech", campus: "Politeknik Harapan Bersama", trl: 7, image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=200&h=130&fit=crop" },
];

export function ProjectDetail({ onNavigate, project }: ProjectDetailProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", org: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const p = project || {
    id: 1,
    title: "AquaMonitor IoT",
    desc: "Sistem monitoring kualitas air tambak berbasis IoT dan machine learning untuk prediksi kondisi air secara real-time. Proyek ini mengintegrasikan sensor multi-parameter (pH, DO, suhu, salinitas, turbiditas) dengan platform cloud dan mobile app untuk akuakultur modern.",
    category: "Teknologi Pertanian",
    campus: "Politeknik Negeri Bandung",
    prodi: "Teknik Elektronika",
    trl: 6,
    tags: ["IoT", "ML", "Akuakultur"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=500&fit=crop",
    rating: 4.9,
    views: 2840,
  };

  const handleSubmitContact = () => {
    setSubmitted(true);
    setTimeout(() => {
      setShowContactModal(false);
      setSubmitted(false);
      setContactForm({ name: "", org: "", email: "", phone: "", message: "" });
    }, 2500);
  };

  const tabs = [
    { id: "overview", label: "Ringkasan" },
    { id: "technical", label: "Teknis" },
    { id: "trl", label: "TRL/PML" },
    { id: "team", label: "Tim" },
  ];

  return (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#1E3A8A] to-[#1e40af] pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={() => onNavigate("explore")}
            className="flex items-center gap-2 text-blue-200 hover:text-white text-sm mb-6 transition-colors"
          >
            <ArrowLeft size={16} />
            Kembali ke Eksplorasi
          </button>

          <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-medium">{p.category}</span>
                {p.tags?.map((tag: string) => (
                  <span key={tag} className="px-2 py-1 rounded-full bg-white/10 text-blue-200 text-xs">{tag}</span>
                ))}
              </div>
              <h1
                className="text-white mb-4"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 700, lineHeight: 1.2 }}
              >
                {p.title}
              </h1>
              <p className="text-blue-200 mb-6 leading-relaxed">{p.desc}</p>

              <div className="flex flex-wrap gap-5">
                <div className="flex items-center gap-2 text-blue-200 text-sm">
                  <Building2 size={16} className="text-[#14B8A6]" />
                  {p.campus}
                </div>
                <div className="flex items-center gap-2 text-blue-200 text-sm">
                  <GraduationCap size={16} className="text-[#14B8A6]" />
                  {p.prodi}
                </div>
                <div className="flex items-center gap-2 text-blue-200 text-sm">
                  <Star size={16} className="fill-amber-400 text-amber-400" />
                  {p.rating} Rating
                </div>
                <div className="flex items-center gap-2 text-blue-200 text-sm">
                  <Eye size={16} />
                  {p.views?.toLocaleString()} Views
                </div>
              </div>
            </div>

            {/* TRL Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-5">
              <div className="text-xs text-blue-300 font-semibold uppercase tracking-wider mb-3">Technology Readiness Level</div>
              <div className="flex items-center gap-3 mb-4">
                <div className="text-4xl font-black text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {p.trl}
                </div>
                <div>
                  <div className="text-white font-semibold">{TRL_INFO[p.trl - 1]?.name}</div>
                  <div className="text-blue-300 text-xs mt-0.5">{TRL_INFO[p.trl - 1]?.desc}</div>
                </div>
              </div>
              <div className="space-y-1">
                {TRL_INFO.map((t) => (
                  <div key={t.level} className="flex items-center gap-2">
                    <div className={`w-full h-1.5 rounded-full ${t.level <= p.trl ? "bg-[#14B8A6]" : "bg-white/20"}`} />
                    <span className={`text-xs w-5 shrink-0 ${t.level <= p.trl ? "text-[#14B8A6]" : "text-blue-300/50"}`}>{t.level}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setShowContactModal(true)}
                className="w-full mt-5 py-3 rounded-xl bg-[#14B8A6] text-white font-semibold text-sm hover:bg-[#0d9488] transition-colors flex items-center justify-center gap-2"
              >
                <MessageSquare size={16} />
                Hubungi Kaprodi
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Image */}
            <div className="rounded-2xl overflow-hidden mb-6 shadow-lg">
              <img src={p.image} alt={p.title} className="w-full h-64 md:h-80 object-cover" />
            </div>

            {/* Tabs */}
            <div className="flex gap-1 p-1 bg-gray-100 rounded-xl mb-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? "bg-white text-[#1E3A8A] shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === "overview" && (
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h3 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Deskripsi Proyek</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {p.desc} Proyek ini dikembangkan selama 2 semester dengan pendekatan design thinking dan metodologi agile.
                  Sistem telah diuji coba di 3 tambak udang di Jawa Barat dengan hasil yang signifikan dalam peningkatan
                  produktivitas dan pengurangan kematian ikan sebesar 40%.
                </p>

                <h4 className="font-semibold text-gray-900 mb-3 text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Fitur Utama</h4>
                <div className="grid sm:grid-cols-2 gap-3 mb-6">
                  {[
                    "Monitoring pH, DO, suhu real-time",
                    "Prediksi kondisi air 24 jam ke depan",
                    "Notifikasi otomatis via WhatsApp",
                    "Dashboard mobile & web responsif",
                    "Integrasi dengan pompa aerasi otomatis",
                    "Laporan historis dan analitik",
                  ].map((f, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle size={16} className="text-[#14B8A6] shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600">{f}</span>
                    </div>
                  ))}
                </div>

                <h4 className="font-semibold text-gray-900 mb-3 text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Manfaat & Dampak</h4>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: "40%", label: "Pengurangan Kematian Ikan" },
                    { value: "3x", label: "Efisiensi Monitoring" },
                    { value: "25%", label: "Peningkatan Produktivitas" },
                  ].map((m, i) => (
                    <div key={i} className="text-center p-4 rounded-xl bg-blue-50 border border-blue-100">
                      <div className="text-2xl font-black text-[#1E3A8A]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{m.value}</div>
                      <div className="text-xs text-gray-500 mt-1">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "technical" && (
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h3 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Spesifikasi Teknis</h3>

                <div className="space-y-4">
                  {[
                    { cat: "Hardware", items: ["ESP32 Microcontroller", "Atlas Scientific pH Sensor", "DO Sensor (ProSolo)", "DS18B20 Temperature", "LoRa E22-900T30D"] },
                    { cat: "Software & Platform", items: ["React Native (Mobile App)", "Node.js + Express (API)", "InfluxDB (Time Series)", "TensorFlow Lite (Edge AI)", "AWS IoT Core"] },
                    { cat: "Machine Learning", items: ["LSTM untuk prediksi time-series", "Akurasi prediksi pH: 96.3%", "Dataset: 8 bulan, 500K data points", "Framework: TensorFlow 2.x", "Model size: 2.4 MB (compressed)"] },
                  ].map((group) => (
                    <div key={group.cat}>
                      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">{group.cat}</div>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span key={item} className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-700 text-sm border border-gray-200">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-100">
                  <div className="flex items-start gap-2">
                    <Award size={16} className="text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-amber-800">Penghargaan</div>
                      <div className="text-xs text-amber-600 mt-0.5">Juara 1 Kompetisi Inovasi Teknologi Pertanian Nasional 2024 – Kementan RI</div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
                    <Download size={14} />
                    Unduh Dokumentasi
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
                    <Play size={14} />
                    Tonton Demo Video
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
                    <Globe size={14} />
                    Buka Prototype
                  </button>
                </div>
              </div>
            )}

            {activeTab === "trl" && (
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h3 className="font-semibold text-gray-900 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Technology Readiness Level (TRL)</h3>
                <p className="text-sm text-gray-500 mb-6">Skala kematangan teknologi dari 1 (prinsip dasar) hingga 9 (siap komersial)</p>

                <div className="space-y-3">
                  {TRL_INFO.map((t) => (
                    <div
                      key={t.level}
                      className={`flex gap-4 p-4 rounded-xl border transition-all ${
                        t.level === p.trl
                          ? "bg-[#14B8A6]/5 border-[#14B8A6] shadow-sm"
                          : t.level < p.trl
                          ? "bg-gray-50 border-gray-100"
                          : "bg-white border-gray-100 opacity-50"
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 ${
                        t.level === p.trl ? "bg-[#14B8A6] text-white" : t.level < p.trl ? "bg-[#1E3A8A]/10 text-[#1E3A8A]" : "bg-gray-100 text-gray-400"
                      }`}>
                        {t.level <= p.trl ? <CheckCircle size={18} /> : t.level}
                      </div>
                      <div className="flex-1">
                        <div className={`text-sm font-semibold ${t.level <= p.trl ? "text-gray-900" : "text-gray-400"}`}>
                          TRL {t.level}: {t.name}
                          {t.level === p.trl && (
                            <span className="ml-2 px-2 py-0.5 rounded-full bg-[#14B8A6] text-white text-xs font-medium">Posisi Saat Ini</span>
                          )}
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">{t.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "team" && (
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h3 className="font-semibold text-gray-900 mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Tim Pengembang</h3>

                <div className="space-y-4">
                  {[
                    { name: "Dian Pratama", role: "Ketua Tim / Embedded Systems", nim: "211311001", avatar: "DP" },
                    { name: "Siti Rahayu", role: "Machine Learning Engineer", nim: "211311023", avatar: "SR" },
                    { name: "Ahmad Fauzi", role: "Mobile & Backend Developer", nim: "211311045", avatar: "AF" },
                    { name: "Nurul Hidayah", role: "UI/UX Designer", nim: "211311067", avatar: "NH" },
                  ].map((member) => (
                    <div key={member.nim} className="flex items-center gap-4 p-4 rounded-xl bg-gray-50">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] flex items-center justify-center text-white text-sm font-semibold shrink-0">
                        {member.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-gray-900">{member.name}</div>
                        <div className="text-xs text-gray-500">{member.role}</div>
                        <div className="text-xs text-gray-400 mt-0.5">NIM: {member.nim}</div>
                      </div>
                      <User size={16} className="text-gray-300" />
                    </div>
                  ))}
                </div>

                <div className="mt-5 pt-5 border-t border-gray-100">
                  <div className="text-sm font-semibold text-gray-900 mb-3">Dosen Pembimbing</div>
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-blue-50 border border-blue-100">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#0d9488] flex items-center justify-center text-white text-sm font-semibold shrink-0">
                      DR
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900">Dr. Ir. Bambang Santoso, M.T.</div>
                      <div className="text-xs text-gray-500">Dosen Teknik Elektronika – Spesialisasi IoT & Embedded Systems</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Contact Card */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h4 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Kontak Resmi</h4>
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
                    <User size={16} className="text-[#2563EB]" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Kaprodi</div>
                    <div className="text-sm font-medium text-gray-800">Prof. Dr. Hendra Wijaya</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-teal-50 flex items-center justify-center">
                    <Mail size={16} className="text-[#14B8A6]" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Email</div>
                    <div className="text-sm text-gray-700">kaprodi.te@polban.ac.id</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center">
                    <Phone size={16} className="text-green-600" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">WhatsApp</div>
                    <div className="text-sm text-gray-700">+62 812-XXXX-XXXX</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center">
                    <MapPin size={16} className="text-orange-600" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Lokasi</div>
                    <div className="text-sm text-gray-700">Bandung, Jawa Barat</div>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowContactModal(true)}
                className="w-full py-3 rounded-xl bg-[#1E3A8A] text-white font-semibold text-sm hover:bg-[#1a3278] transition-colors flex items-center justify-center gap-2"
              >
                <MessageSquare size={16} />
                Kirim Pesan Kolaborasi
              </button>
            </div>

            {/* VokaAI Suggestion */}
            <div className="bg-gradient-to-br from-[#1E3A8A]/5 to-[#14B8A6]/5 rounded-2xl border border-[#1E3A8A]/10 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={16} className="text-[#14B8A6]" />
                <span className="text-sm font-semibold text-[#1E3A8A]">Saran VokaAI</span>
              </div>
              <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                Proyek ini sangat cocok untuk UMKM tambak skala menengah. Pertimbangkan juga untuk melihat
                proyek terkait yang bisa diintegrasikan.
              </p>
              <button
                onClick={() => onNavigate("explore")}
                className="text-xs text-[#2563EB] font-medium flex items-center gap-1 hover:gap-2 transition-all"
              >
                Lihat Proyek Serupa <ChevronRight size={12} />
              </button>
            </div>

            {/* Related Projects */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h4 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Proyek Terkait</h4>
              <div className="space-y-3">
                {RELATED_PROJECTS.map((rp) => (
                  <div
                    key={rp.id}
                    onClick={() => onNavigate("project-detail", rp)}
                    className="flex gap-3 cursor-pointer group"
                  >
                    <img src={rp.image} alt={rp.title} className="w-16 h-12 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-800 group-hover:text-[#2563EB] transition-colors truncate">{rp.title}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{rp.campus}</div>
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(9)].map((_, j) => (
                          <div key={j} className={`h-1 w-1 rounded-full ${j < rp.trl ? "bg-[#14B8A6]" : "bg-gray-200"}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg">
            {submitted ? (
              <div className="p-10 text-center">
                <div className="w-16 h-16 rounded-full bg-[#14B8A6]/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-[#14B8A6]" />
                </div>
                <h3 className="text-gray-900 font-bold text-xl mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Pesan Terkirim!</h3>
                <p className="text-gray-500 text-sm">Kaprodi akan menghubungi Anda dalam 1-3 hari kerja.</p>
              </div>
            ) : (
              <>
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-gray-900 font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Hubungi Kaprodi</h3>
                      <p className="text-xs text-gray-500 mt-0.5">Untuk proyek: {p.title}</p>
                    </div>
                    <button onClick={() => setShowContactModal(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                      ✕
                    </button>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nama Lengkap *</label>
                      <input
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Instansi/Perusahaan *</label>
                      <input
                        value={contactForm.org}
                        onChange={(e) => setContactForm({ ...contactForm, org: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10"
                        placeholder="PT. Contoh"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email *</label>
                      <input
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10"
                        placeholder="john@company.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">WhatsApp</label>
                      <input
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10"
                        placeholder="+62 8xx-xxxx-xxxx"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Pesan & Kebutuhan Kolaborasi *</label>
                    <textarea
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      rows={4}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 resize-none"
                      placeholder="Ceritakan kebutuhan dan tujuan kolaborasi Anda..."
                    />
                  </div>
                  <button
                    onClick={handleSubmitContact}
                    disabled={!contactForm.name || !contactForm.email || !contactForm.message}
                    className="w-full py-3.5 rounded-xl bg-[#1E3A8A] text-white font-semibold text-sm hover:bg-[#1a3278] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Kirim Pesan Kolaborasi
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
