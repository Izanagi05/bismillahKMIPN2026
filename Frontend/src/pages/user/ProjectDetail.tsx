import { useState, useEffect } from "react";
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
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [p, setP] = useState<any>(project);
  const [loading, setLoading] = useState(!project);

  useEffect(() => {
    const fetchProject = async () => {
      const searchParams = new URLSearchParams(window.location.search);
      const id = searchParams.get('id') || project?.id || project?.project_id;

      if (!id) return;

      try {
        setLoading(true);
        const res = await fetch(`http://localhost:8000/api/projects/${id}`);
        const result = await res.json();

        // Handle Laravel findOrFail directly returns the object
        const data = result.data || result;

        setP({
          id: data.project_id || data.id,
          title: data.judul,
          desc: data.deskripsi_detail,
          category: data.kategori?.nama || "Kategori Inovasi", // fallback
          campus: data.politeknik_prodi?.politeknik?.nama || "Politeknik", // fallback
          prodi: data.politeknik_prodi?.prodi?.nama || "Program Studi", // fallback
          subtitle: data.subtitle || "",
          tags: data.tags ? data.tags.split(',') : [],
          image: data.thumbnail_url || "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=500&fit=crop",
          demo_url: data.demo_url,
          dokumentasi_url: data.dokumentasi_url,
          repository_url: data.repository_url,
          rating: data.rating || 0,
          views: data.jumlah_dilihat || 0,
          hardware: data.hardware_spec,
          software: data.software_spec,
          mlInfo: data.ml_spec,
          awards: data.awards,
          members: data.members || [],
          supervisors: data.supervisors || []
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [project]);

  const handleSubmitContact = async () => {
    setErrors({});
    setSubmitting(true);
    
    try {
      const payload = {
        project_id: p.id,
        nama_pengirim: contactForm.name,
        email_pengirim: contactForm.email,
        nomor_telepon_pengirim: contactForm.phone,
        instansi: contactForm.org,
        pesan: contactForm.message,
        status: "New"
      };

      const res = await fetch("http://localhost:8000/api/project-inquiries/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 422) {
          // Laravel validation errors format mapping
          const newErrors: Record<string, string> = {};
          if (data.errors) {
            if (data.errors.nama_pengirim) newErrors.name = data.errors.nama_pengirim[0];
            if (data.errors.email_pengirim) newErrors.email = data.errors.email_pengirim[0];
            if (data.errors.nomor_telepon_pengirim) newErrors.phone = data.errors.nomor_telepon_pengirim[0];
            if (data.errors.instansi) newErrors.org = data.errors.instansi[0];
            if (data.errors.pesan) newErrors.message = data.errors.pesan[0];
          }
          setErrors(newErrors);
          return;
        }
        throw new Error(data.message || "Terjadi kesalahan pada server");
      }

      setSubmitted(true);
      setTimeout(() => {
        setShowContactModal(false);
        setSubmitted(false);
        setContactForm({ name: "", org: "", email: "", phone: "", message: "" });
      }, 2500);

    } catch (error: any) {
      alert("Error: " + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const tabs = [
    { id: "overview", label: "Ringkasan" },
    { id: "technical", label: "Teknis" },
    { id: "team", label: "Tim" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-gray-500">
          <div className="w-8 h-8 rounded-full border-2 border-[#1E3A8A] border-t-transparent animate-spin" />
          <span className="text-sm font-medium">Memuat detail inovasi...</span>
        </div>
      </div>
    );
  }

  if (!p) return null;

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
                className="text-white mb-2"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 700, lineHeight: 1.2 }}
              >
                {p.title}
              </h1>
              {p.subtitle && (
                <div className="text-blue-100 text-lg mb-4 font-medium">{p.subtitle}</div>
              )}

              <div className="flex flex-wrap gap-5">
                <div className="flex items-center gap-2 text-blue-200 text-sm">
                  <Building2 size={16} className="text-[#14B8A6]" />
                  {p.campus}
                </div>
                <div className="flex items-center gap-2 text-blue-200 text-sm">
                  <GraduationCap size={16} className="text-[#14B8A6]" />
                  {p.prodi}
                </div>
                {/* <div className="flex items-center gap-2 text-blue-200 text-sm">
                  <Star size={16} className="fill-amber-400 text-amber-400" />
                  {p.rating} Rating
                </div> */}
                <div className="flex items-center gap-2 text-blue-200 text-sm">
                  <Eye size={16} />
                  {p.views?.toLocaleString()} Views
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="rounded-2xl border border-white/20 overflow-hidden shadow-2xl h-64 lg:h-auto relative group">
              <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {p.demo_url ? (
              <div className="rounded-2xl overflow-hidden mb-6 shadow-lg bg-black aspect-video relative">
                <iframe
                  className="w-full h-full absolute inset-0"
                  src={(() => {
                    const url = p.demo_url;
                    if (url.includes('youtube.com/watch?v=')) return url.replace('watch?v=', 'embed/');
                    if (url.includes('youtu.be/')) {
                      const videoId = url.split('youtu.be/')[1].split('?')[0];
                      return `https://www.youtube.com/embed/${videoId}`;
                    }
                    return url;
                  })()}
                  title="Demo Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            ) : (
              <div className="rounded-2xl overflow-hidden mb-6 shadow-lg bg-gray-200 aspect-video flex flex-col items-center justify-center text-gray-500">
                <Play size={48} className="mb-3 opacity-20" />
                <span className="text-sm font-medium">Video Demo Belum Tersedia</span>
              </div>
            )}

            {/* Tabs */}
            <div className="flex gap-1 p-1 bg-gray-100 rounded-xl mb-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id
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



            {activeTab === "team" && (
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h3 className="font-semibold text-gray-900 mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Tim Pengembang</h3>

                <div className="space-y-4">
                  {(p.members || []).map((member: any) => (
                    <div key={member.member_id || member.nama} className="flex items-center gap-4 p-4 rounded-xl bg-gray-50">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] flex items-center justify-center text-white text-sm font-semibold shrink-0">
                        {member.nama ? member.nama.substring(0, 2).toUpperCase() : "M"}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-gray-900">{member.nama}</div>
                        <div className="text-xs text-gray-500">{member.peran || 'Anggota Tim'}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{member.tanggung_jawab || ''}</div>
                      </div>
                      <User size={16} className="text-gray-300" />
                    </div>
                  ))}
                  {(!p.members || p.members.length === 0) && (
                    <div className="text-sm text-gray-500 italic">Belum ada data anggota tim.</div>
                  )}
                </div>

                <div className="mt-5 pt-5 border-t border-gray-100">
                  <div className="text-sm font-semibold text-gray-900 mb-3">Dosen Pembimbing</div>
                  <div className="space-y-3">
                    {(p.supervisors || []).map((spv: any) => (
                      <div key={spv.supervisor_id || spv.nama_dosen} className="flex items-center gap-4 p-4 rounded-xl bg-blue-50 border border-blue-100">
                        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#0d9488] flex items-center justify-center text-white text-sm font-semibold shrink-0">
                          {spv.nama_dosen ? spv.nama_dosen.substring(0, 2).toUpperCase() : "DR"}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900">{spv.nama_dosen}</div>
                          <div className="text-xs text-gray-500">{spv.spesialisasi || 'Dosen Pembimbing'}</div>
                        </div>
                      </div>
                    ))}
                    {(!p.supervisors || p.supervisors.length === 0) && (
                      <div className="text-sm text-gray-500 italic">Belum ada data pembimbing.</div>
                    )}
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
                        className={`w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-colors ${errors.name ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10'}`}
                        placeholder="John Doe"
                      />
                      {errors.name && <span className="text-red-500 text-xs mt-1 block">{errors.name}</span>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Instansi/Perusahaan *</label>
                      <input
                        value={contactForm.org}
                        onChange={(e) => setContactForm({ ...contactForm, org: e.target.value })}
                        className={`w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-colors ${errors.org ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10'}`}
                        placeholder="PT. Contoh"
                      />
                      {errors.org && <span className="text-red-500 text-xs mt-1 block">{errors.org}</span>}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email *</label>
                      <input
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className={`w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-colors ${errors.email ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10'}`}
                        placeholder="john@company.com"
                      />
                      {errors.email && <span className="text-red-500 text-xs mt-1 block">{errors.email}</span>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">WhatsApp</label>
                      <input
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        className={`w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-colors ${errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10'}`}
                        placeholder="+62 8xx-xxxx-xxxx"
                      />
                      {errors.phone && <span className="text-red-500 text-xs mt-1 block">{errors.phone}</span>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Pesan & Kebutuhan Kolaborasi *</label>
                    <textarea
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      rows={4}
                      className={`w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-colors resize-none ${errors.message ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10'}`}
                      placeholder="Ceritakan kebutuhan dan tujuan kolaborasi Anda..."
                    />
                    {errors.message && <span className="text-red-500 text-xs mt-1 block">{errors.message}</span>}
                  </div>
                  <button
                    onClick={handleSubmitContact}
                    disabled={!contactForm.name || !contactForm.email || !contactForm.message || submitting}
                    className="w-full py-3.5 rounded-xl bg-[#1E3A8A] text-white font-semibold text-sm hover:bg-[#1a3278] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {submitting ? "Mengirim..." : "Kirim Pesan Kolaborasi"}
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
