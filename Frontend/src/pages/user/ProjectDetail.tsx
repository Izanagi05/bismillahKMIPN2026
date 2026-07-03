import { useState, useEffect } from "react";
import {
  ArrowLeft, Star, Eye, Share2, BookmarkPlus, ExternalLink,
  MessageSquare, User, GraduationCap, Building2, Tag, Cpu,
  CheckCircle, ChevronRight, Play, Download, Globe,
  Award, Users, Clock, Sparkles, Phone, Mail, MapPin
} from "lucide-react";
import apiClient from "../../services/api/client";

interface ProjectDetailProps {
  onNavigate: (page: string, data?: any) => void;
  project?: any;
}

export function ProjectDetail({ onNavigate, project }: ProjectDetailProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", org: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [p, setP] = useState<any>(project);
  const [loading, setLoading] = useState(!project);
  const [relatedProjects, setRelatedProjects] = useState<any[]>([]);

  useEffect(() => {
    const fetchProject = async () => {
      const searchParams = new URLSearchParams(window.location.search);
      const id = searchParams.get('id') || project?.id || project?.project_id;

      if (!id) return;

      try {
        setLoading(true);
        const data: any = await apiClient.get(`/projects/${id}`);

        setP({
          id: data.project_id || data.id,
          title: data.judul,
          desc: data.deskripsi_detail,
          category: data.kategori?.nama || "Kategori Inovasi",
          campus: data.politeknik_prodi?.politeknik?.nama || "Politeknik",
          prodi: data.politeknik_prodi?.prodi?.nama || "Program Studi",
          subtitle: data.subtitle || "",
          tags: data.tags ? (typeof data.tags === 'string' ? data.tags.split(',') : data.tags) : [],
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
          supervisors: data.supervisors || [],
          kaprodi: data.kaprodi || null,
          contactEmail: data.contact_email,
          contactPhone: data.contact_phone,
          location: data.lokasi_riset,
        });

        if (data.kategori_id) {
           const allProjectsRes: any = await apiClient.get('/projects');
           const related = allProjectsRes
             .filter((proj: any) => proj.kategori_id === data.kategori_id && (proj.project_id !== id && proj.id !== id))
             .slice(0, 3)
             .map((proj: any) => ({
                id: proj.project_id || proj.id,
                title: proj.judul,
                category: proj.kategori?.nama || "Umum",
                campus: proj.politeknik_prodi?.politeknik?.nama || "Politeknik",
                image: proj.thumbnail_url || "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=200&h=130&fit=crop"
             }));
           setRelatedProjects(related);
        }
        
        // Track project view
        const sessionToken = sessionStorage.getItem('vokahub_session_token') || Math.random().toString(36).substring(2);
        sessionStorage.setItem('vokahub_session_token', sessionToken);
        
        apiClient.post(`/tracking/project/${id}`, { session_token: sessionToken })
          .then((res: any) => {
            if (res.data && res.data.jumlah_dilihat) {
              setP((prev: any) => ({ ...prev, views: res.data.jumlah_dilihat }));
            }
          })
          .catch(err => console.error("Project tracking error:", err));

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

      await apiClient.post("/project-inquiries/create", payload);
      setSubmitted(true);
      setTimeout(() => {
        setShowContactModal(false);
        setSubmitted(false);
        setContactForm({ name: "", org: "", email: "", phone: "", message: "" });
      }, 2500);

    } catch (error: any) {
      if (error.response?.status === 422) {
          const newErrors: Record<string, string> = {};
          const errData = error.response.data.errors;
          if (errData) {
            if (errData.nama_pengirim) newErrors.name = errData.nama_pengirim[0];
            if (errData.email_pengirim) newErrors.email = errData.email_pengirim[0];
            if (errData.nomor_telepon_pengirim) newErrors.phone = errData.nomor_telepon_pengirim[0];
            if (errData.instansi) newErrors.org = errData.instansi[0];
            if (errData.pesan) newErrors.message = errData.pesan[0];
          }
          setErrors(newErrors);
      } else {
        alert("Terjadi kesalahan pada server");
      }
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
            <div className="lg:col-span-2 min-w-0">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-medium">{p.category}</span>
                {p.tags?.map((tag: string) => (
                  <span key={tag} className="px-2 py-1 rounded-full bg-white/10 text-blue-200 text-xs">{tag}</span>
                ))}
              </div>
              <h1
                className="text-white mb-2 break-words"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 700, lineHeight: 1.2 }}
              >
                {p.title}
              </h1>
              {p.subtitle && (
                <div className="text-blue-100 text-lg mb-4 font-medium break-words">{p.subtitle}</div>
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
                <div className="flex items-center gap-2 text-blue-200 text-sm">
                  <Eye size={16} />
                  {p.views?.toLocaleString()} Views
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/20 overflow-hidden shadow-2xl h-64 w-full relative bg-[#0b1329] flex items-center justify-center group">
              <div 
                className="absolute inset-0 bg-cover bg-center blur-md opacity-30" 
                style={{ backgroundImage: `url(${p.image})` }}
              />
              <img 
                src={p.image} 
                alt={p.title} 
                className="max-w-full max-h-full object-contain relative z-10 transition-transform duration-700 group-hover:scale-105" 
              />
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

            {activeTab === "overview" && (
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h3 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Deskripsi Proyek</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 break-words">
                  {p.desc}
                </p>
              </div>
            )}

            {activeTab === "technical" && (
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h3 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Spesifikasi Teknis</h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Hardware</div>
                    <p className="text-sm text-gray-600 break-words">{p.hardware || "Tidak ada data"}</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Software</div>
                    <p className="text-sm text-gray-600 break-words">{p.software || "Tidak ada data"}</p>
                  </div>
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
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-gray-900 break-words">{member.nama}</div>
                        <div className="text-xs text-gray-500 break-words">{member.peran || 'Anggota Tim'}</div>
                        <div className="text-xs text-gray-400 mt-0.5 break-words">{member.tanggung_jawab || ''}</div>
                      </div>
                      <User size={16} className="text-gray-300 shrink-0" />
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
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-gray-900 break-words">{spv.nama_dosen}</div>
                          <div className="text-xs text-gray-500 break-words">{spv.spesialisasi || 'Dosen Pembimbing'}</div>
                        </div>
                      </div>
                    ))}
                    {(!p.supervisors || p.supervisors.length === 0) && (
                      <div className="text-sm text-gray-500 italic">Belum ada data pembimbing.</div>
                    )}
                  </div>
                </div>

                <div className="mt-5 pt-5 border-t border-gray-100">
                  <div className="text-sm font-semibold text-gray-900 mb-3">Kontak & Lokasi Riset Resmi</div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                        <Mail size={16} className="text-[#2563EB]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Email Resmi</div>
                        <div className="text-xs font-medium text-gray-700 truncate" title={p.contactEmail || "-"}>
                          {p.contactEmail || "-"}
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                        <Phone size={16} className="text-green-600" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">WhatsApp</div>
                        <div className="text-xs font-medium text-gray-700 truncate" title={p.contactPhone || "-"}>
                          {p.contactPhone || "-"}
                        </div>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                        <MapPin size={16} className="text-orange-600" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Lokasi Riset</div>
                        <div className="text-xs font-medium text-gray-700 truncate" title={p.location || "-"}>
                          {p.location || "-"}
                        </div>
                      </div>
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
                    <div className="text-sm font-medium text-gray-800">{p.kaprodi?.nama || "Kaprodi Vokasi"}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-teal-50 flex items-center justify-center">
                    <Mail size={16} className="text-[#14B8A6]" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Email</div>
                    <div className="text-sm text-gray-700 truncate max-w-[180px]" title={p.kaprodi?.email || "kontak@vokahub.go.id"}>
                      {p.kaprodi?.email || "kontak@vokahub.go.id"}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center">
                    <Phone size={16} className="text-green-600" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">WhatsApp</div>
                    <div className="text-sm text-gray-700" title={p.kaprodi?.no_telp || "-"}>
                      {p.kaprodi?.no_telp || "-"}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center">
                    <MapPin size={16} className="text-orange-600" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Institusi</div>
                    <div className="text-sm text-gray-700 truncate max-w-[180px]" title={p.campus}>
                      {p.campus}
                    </div>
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
                {relatedProjects.map((rp) => (
                  <div
                    key={rp.id}
                    onClick={() => onNavigate("project-detail", rp)}
                    className="flex gap-3 cursor-pointer group"
                  >
                    <img src={rp.image} alt={rp.title} className="w-16 h-12 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-800 group-hover:text-[#2563EB] transition-colors truncate">{rp.title}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{rp.campus}</div>
                    </div>
                  </div>
                ))}
                {relatedProjects.length === 0 && (
                  <div className="text-xs text-gray-400">Tidak ada proyek terkait.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden">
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
