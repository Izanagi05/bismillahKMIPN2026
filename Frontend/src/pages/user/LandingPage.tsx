import { useState, useEffect, useRef } from "react";
import {
  Search, ArrowRight, Sparkles, Cpu, Zap, Globe, Users, Award,
  BookOpen, Building2, ChevronRight, Star, TrendingUp, ExternalLink,
  CheckCircle, MessageSquare, FlaskConical, Leaf, Wrench, Monitor,
  HeartPulse, Lightbulb, Play, Eye
} from "lucide-react";
import { CardComponent } from "../../components/user/CardComponent";
import apiClient from "../../services/api/client";
import politeknikService from "../../services/politeknikService";
import { CardSkeleton } from "../../components/ui/LoadingComponents";

interface LandingPageProps {
  onNavigate: (page: string, data?: any) => void;
}

const TYPING_PHRASES = [
  "mesin pengupas nanas otomatis...",
  "sistem monitoring kualitas air...",
  "aplikasi manajemen UMKM...",
  "robot sortir sampah berbasis AI...",
  "alat deteksi dini penyakit tanaman...",
];

const FEATURED_PROJECTS = [
  {
    id: 1,
    title: "AquaMonitor IoT",
    desc: "Sistem monitoring kualitas air tambak berbasis IoT dan machine learning untuk prediksi kondisi air secara real-time.",
    category: "Teknologi Pertanian",
    campus: "Politeknik Negeri Bandung",
    prodi: "Teknik Elektronika",
    trl: 6,
    tags: ["IoT", "ML", "Akuakultur"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=250&fit=crop",
    color: "from-blue-500 to-cyan-500",
    rating: 4.9,
    views: 2840,
  },
  {
    id: 2,
    title: "UMKMDigital Suite",
    desc: "Platform manajemen terpadu untuk UMKM mencakup POS, inventori, laporan keuangan, dan marketplace terintegrasi.",
    category: "Teknologi Bisnis",
    campus: "Politeknik Elektronika Negeri Surabaya",
    prodi: "Teknik Informatika",
    trl: 7,
    tags: ["Web App", "Mobile", "UMKM"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
    color: "from-purple-500 to-blue-500",
    rating: 4.8,
    views: 3210,
  },
  {
    id: 3,
    title: "CropScan AI",
    desc: "Deteksi dini penyakit tanaman padi menggunakan computer vision dan deep learning dengan akurasi 94.7%.",
    category: "AgriTech",
    campus: "Politeknik Pertanian Negeri Samarinda",
    prodi: "Teknologi Hasil Pertanian",
    trl: 5,
    tags: ["AI", "Computer Vision", "Pertanian"],
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&h=250&fit=crop",
    color: "from-green-500 to-teal-500",
    rating: 4.7,
    views: 1920,
  },
  {
    id: 4,
    title: "SmartWaste Sorter",
    desc: "Robot pemilah sampah otomatis berbasis conveyor dengan klasifikasi sampah menggunakan YOLO v8.",
    category: "Lingkungan",
    campus: "Politeknik Manufaktur Negeri Bandung",
    prodi: "Teknik Mekatronika",
    trl: 5,
    tags: ["Robotik", "AI", "Lingkungan"],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop",
    color: "from-orange-500 to-red-500",
    rating: 4.6,
    views: 1650,
  },
  {
    id: 5,
    title: "MediCheck Pro",
    desc: "Sistem triase digital berbasis AI untuk puskesmas dan klinik dengan rekam medis terintegrasi BPJS.",
    category: "Kesehatan",
    campus: "Politeknik Kesehatan Kemenkes Jakarta",
    prodi: "Rekam Medis",
    trl: 6,
    tags: ["HealthTech", "AI", "BPJS"],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=250&fit=crop",
    color: "from-rose-500 to-pink-500",
    rating: 4.8,
    views: 2100,
  },
  {
    id: 6,
    title: "EnerSolar MPPT",
    desc: "Kontroler MPPT adaptif untuk panel surya dengan efisiensi konversi 98.2% menggunakan algoritma P&O.",
    category: "Energi Terbarukan",
    campus: "Politeknik Negeri Semarang",
    prodi: "Teknik Elektro",
    trl: 6,
    tags: ["Energi", "Elektronika", "MPPT"],
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=250&fit=crop",
    color: "from-yellow-500 to-orange-500",
    rating: 4.7,
    views: 1780,
  },
];

const CATEGORIES = [
  { icon: <Cpu size={22} />, label: "Teknologi & IT", count: 312, color: "bg-blue-50 text-blue-600 border-blue-100" },
  { icon: <Leaf size={22} />, label: "AgriTech", count: 187, color: "bg-green-50 text-green-600 border-green-100" },
  { icon: <Wrench size={22} />, label: "Manufaktur", count: 234, color: "bg-orange-50 text-orange-600 border-orange-100" },
  { icon: <HeartPulse size={22} />, label: "Kesehatan", count: 145, color: "bg-rose-50 text-rose-600 border-rose-100" },
  { icon: <Monitor size={22} />, label: "Digital Bisnis", count: 198, color: "bg-purple-50 text-purple-600 border-purple-100" },
  { icon: <Zap size={22} />, label: "Energi Terbarukan", count: 89, color: "bg-yellow-50 text-yellow-600 border-yellow-100" },
  { icon: <Globe size={22} />, label: "Lingkungan", count: 112, color: "bg-teal-50 text-teal-600 border-teal-100" },
  { icon: <FlaskConical size={22} />, label: "Riset Terapan", count: 276, color: "bg-indigo-50 text-indigo-600 border-indigo-100" },
];



const TRL_LABELS: Record<number, string> = {
  1: "Prinsip Dasar",
  2: "Konsep Teknologi",
  3: "Bukti Konsep",
  4: "Validasi Lab",
  5: "Validasi Lingkungan",
  6: "Demo Prototipe",
  7: "Demo Sistem",
  8: "Sistem Lengkap",
  9: "Sistem Teruji",
};

function CountUpStat({ value }: { value: string }) {
  const [displayValue, setDisplayValue] = useState("0");
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    
    // Fallback for non-animatable or loading state
    if (value === "..." || value === "0") {
      setDisplayValue(value);
      return;
    }

    const match = value.match(/^([0-9.,]+)(.*)$/);
    if (!match) {
      setDisplayValue(value);
      return;
    }

    const numPart = match[1];
    const suffix = match[2];
    
    // Clean string to parse target number
    const isFloat = numPart.includes('.') && numPart.split('.')[1].length !== 3;
    const targetNum = isFloat ? parseFloat(numPart) : parseInt(numPart.replace(/\./g, ''), 10);
    
    if (isNaN(targetNum)) {
      setDisplayValue(value);
      return;
    }

    let frame = 0;
    const totalFrames = 90; // 1.5 seconds at 60fps
    
    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = targetNum * easeOut;
      
      if (frame >= totalFrames) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        if (isFloat) {
          setDisplayValue(current.toFixed(1) + suffix);
        } else {
          setDisplayValue(Math.floor(current).toLocaleString('id-ID') + suffix);
        }
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [inView, value]);

  return <div ref={ref}>{displayValue}</div>;
}

function HowItWorksScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || window.innerWidth < 768) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const scrollProgress = -rect.top; 
      const scrollable = rect.height - windowHeight;
      
      if (rect.top > 0) {
        setActiveStep(0);
      } else if (scrollable > 0 && scrollProgress >= scrollable) {
        setActiveStep(2);
      } else if (scrollable > 0) {
        const progress = scrollProgress / scrollable;
        if (progress < 0.33) setActiveStep(0);
        else if (progress < 0.66) setActiveStep(1);
        else setActiveStep(2);
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const steps = [
    {
      num: "01",
      icon: <Search size={24} />,
      title: "Cari atau Ceritakan Kebutuhan",
      desc: "Gunakan searchbar atau VokaAI untuk mencari solusi. Ceritakan kebutuhan dalam bahasa sehari-hari.",
      color: "text-blue-600 bg-blue-100",
      activeColor: "bg-blue-600 text-white shadow-blue-500/50",
    },
    {
      num: "02",
      icon: <Sparkles size={24} />,
      title: "AI Merekomendasikan Solusi",
      desc: "VokaAI mencari inovasi yang paling relevan dari database 3.800+ proyek mahasiswa seluruh Indonesia.",
      color: "text-teal-600 bg-teal-100",
      activeColor: "bg-teal-600 text-white shadow-teal-500/50",
    },
    {
      num: "03",
      icon: <MessageSquare size={24} />,
      title: "Hubungi & Kolaborasi",
      desc: "Kirim pesan langsung ke Kaprodi yang bertanggung jawab untuk memulai proses kolaborasi.",
      color: "text-purple-600 bg-purple-100",
      activeColor: "bg-purple-600 text-white shadow-purple-500/50",
    }
  ];

  return (
    <section ref={containerRef} className="md:h-[120vh] relative bg-white">
      <div className="md:sticky md:top-0 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full bg-[#14B8A6]/10 text-[#14B8A6] text-xs font-semibold uppercase tracking-wider mb-4">
              Cara Kerja
            </span>
            <h2
              className="text-gray-900"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 700 }}
            >
              Mudah & Cepat untuk Semua Pihak
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => {
              const isActive = isMobile || i === activeStep;
              const isPast = isMobile || i < activeStep;
              
              return (
                <div key={i} className={`relative text-center transition-all duration-700 ${isActive ? 'opacity-100 scale-105' : 'opacity-40 scale-95'} ${isPast ? 'opacity-100' : ''}`}>
                  {i < 2 && (
                    <div className="hidden md:block absolute top-12 left-[calc(50%+3rem)] right-0 h-0.5 bg-gray-200">
                      <div 
                        className="h-full bg-[#14B8A6] transition-all duration-1000 ease-out" 
                        style={{ width: isPast || (isActive && activeStep > i) ? '100%' : '0%' }}
                      />
                    </div>
                  )}
                  <div className={`inline-flex p-4 rounded-2xl mb-4 transition-all duration-700 shadow-lg ${isActive || isPast ? step.activeColor : step.color + ' shadow-transparent'}`}>
                    {step.icon}
                  </div>
                  <div className={`text-3xl font-black mb-2 transition-colors duration-700 ${isActive || isPast ? 'text-gray-300' : 'text-gray-100'}`} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {step.num}
                  </div>
                  <h3 className={`font-semibold mb-3 transition-colors duration-700 ${isActive || isPast ? 'text-gray-900' : 'text-gray-400'}`} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {step.title}
                  </h3>
                  <p className={`text-sm leading-relaxed transition-colors duration-700 ${isActive || isPast ? 'text-gray-600' : 'text-gray-400'}`}>{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [typingIdx, setTypingIdx] = useState(0);
  const [typingText, setTypingText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [aiThinking, setAiThinking] = useState(false);
  
  const [featuredProjects, setFeaturedProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [metricsData, setMetricsData] = useState([
    { value: "142", label: "Politeknik", sub: "Seluruh Indonesia", icon: <Building2 size={24} /> },
    { value: "3.8K+", label: "Inovasi Aktif", sub: "Siap dikolaborasikan", icon: <Lightbulb size={24} /> },
    { value: "120+", label: "Kolaborasi", sub: "Berhasil terjalin", icon: <Users size={24} /> },
    { value: "10K+", label: "Kunjungan", sub: "Website dilihat", icon: <Eye size={24} /> },
  ]);

  useEffect(() => {
    Promise.all([
      apiClient.get('/projects'),
      politeknikService.getAll()
    ])
      .then(([projectsData, politeknikData]: [any, any]) => {
        const publishedData = projectsData.filter((d: any) => d.is_published === 1 || d.is_published === true);
        const mapped = publishedData.map((d: any) => ({
          id: d.project_id || d.id,
          title: d.judul,
          subtitle: d.subtitle || "",
          desc: d.deskripsi_singkat || d.deskripsi_detail,
          category: d.kategori?.nama || "Umum",
          campus: d.politeknik_prodi?.politeknik?.nama || "Politeknik Negeri",
          prodi: d.politeknik_prodi?.prodi?.nama || "Program Studi",
          trl: 6,
          tags: d.tags ? d.tags.split(',') : [],
          image: d.thumbnail_url || "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=250&fit=crop",
          color: "from-blue-500 to-cyan-500",
          rating: 0,
          views: d.jumlah_dilihat || 0,
          originalData: d
        }));
        
        // Calculate dynamic metrics
        const totalPoliteknikMaster = Array.isArray(politeknikData) ? politeknikData.length : 0;
        const totalInovasi = publishedData.length;
        const totalViews = publishedData.reduce((sum: number, d: any) => sum + (d.jumlah_dilihat || 0), 0);

        // Initial metrics based on data
        setMetricsData([
          { value: totalPoliteknikMaster > 0 ? totalPoliteknikMaster.toString() : "142", label: "Politeknik", sub: "Seluruh Indonesia", icon: <Building2 size={24} /> },
          { value: totalInovasi > 0 ? totalInovasi.toString() : "3.8K+", label: "Inovasi Aktif", sub: "Siap dikolaborasikan", icon: <Lightbulb size={24} /> },
          { value: "120+", label: "Kolaborasi", sub: "Berhasil terjalin", icon: <Users size={24} /> },
          { value: totalViews > 0 ? totalViews.toLocaleString('id-ID') : "10K+", label: "Kunjungan", sub: "Website dilihat", icon: <Eye size={24} /> },
        ]);

        // Tracker logic
        const sessionToken = sessionStorage.getItem('vokahub_session_token') || Math.random().toString(36).substring(2);
        sessionStorage.setItem('vokahub_session_token', sessionToken);
        
        apiClient.post('/tracking/visit', { session_token: sessionToken })
          .then((res: any) => {
            if (res.data && res.data.total_visits !== undefined) {
               const realVisits = res.data.total_visits;
               // Update only the Kunjungan metric, adding a 10K baseline to make it look big if desired
               setMetricsData(prev => {
                 const newMetrics = [...prev];
                 newMetrics[3] = { ...newMetrics[3], value: (10000 + realVisits).toLocaleString('id-ID') + "+" };
                 return newMetrics;
               });
            }
          })
          .catch(err => console.error("Tracking error:", err));

        // just take the 6 latest projects as featured
        mapped.sort((a: any, b: any) => b.id - a.id);
        setFeaturedProjects(mapped.slice(0, 6));
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const phrase = TYPING_PHRASES[typingIdx];
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && typingText.length < phrase.length) {
      timer = setTimeout(() => setTypingText(phrase.slice(0, typingText.length + 1)), 60);
    } else if (!isDeleting && typingText.length === phrase.length) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typingText.length > 0) {
      timer = setTimeout(() => setTypingText(typingText.slice(0, -1)), 30);
    } else if (isDeleting && typingText.length === 0) {
      setIsDeleting(false);
      setTypingIdx((i) => (i + 1) % TYPING_PHRASES.length);
    }

    return () => clearTimeout(timer);
  }, [typingText, isDeleting, typingIdx]);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setAiThinking(true);
      setTimeout(() => {
        setAiThinking(false);
        onNavigate("explore", { query: searchQuery });
      }, 1200);
    } else {
      onNavigate("explore");
    }
  };

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#EFF6FF] via-white to-[#F0FDFA]" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-0 w-64 h-64 bg-teal-100/30 rounded-full blur-3xl" />

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%231E3A8A' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E\")",
        }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1E3A8A]/8 border border-[#1E3A8A]/20 mb-8">
              <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse" />
              <span className="text-[#1E3A8A] text-sm font-medium">Platform Inovasi Vokasi Nasional</span>
            </div>

            {/* Headline */}
            <h1
              className="mb-6 text-gray-900"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "clamp(36px, 5vw, 64px)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              Temukan Inovasi{" "}
              <span className="relative">
                <span className="relative z-10 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] bg-clip-text text-transparent">
                  Politeknik
                </span>
                <span className="absolute -bottom-1 left-0 right-0 h-3 bg-[#14B8A6]/20 rounded-full" />
              </span>
              <br />
              yang Mengubah{" "}
              <span className="bg-gradient-to-r from-[#14B8A6] to-[#0d9488] bg-clip-text text-transparent">
                Dunia Nyata
              </span>
            </h1>

            <p className="text-gray-500 mb-10 max-w-2xl mx-auto" style={{ fontSize: "18px", lineHeight: 1.7 }}>
              InnoForge menghubungkan{" "}
              <strong className="text-gray-700">3.800+ inovasi mahasiswa vokasi</strong>{" "}
              dari 142 politeknik se-Indonesia dengan kebutuhan nyata masyarakat, UMKM, dan industri melalui kecerdasan buatan.
            </p>

            {/* AI Search Box */}
            <div className="max-w-2xl mx-auto mb-6">
              <div className="relative flex items-center bg-white rounded-2xl shadow-xl shadow-blue-100/50 border border-gray-200 p-2 hover:border-[#2563EB]/40 transition-colors group">
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] mr-2 shrink-0">
                  <Sparkles size={16} className="text-white" />
                  <span className="text-white text-xs font-semibold hidden sm:block">VokaAI</span>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  placeholder={`Cari: ${typingText}|`}
                  className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-400 text-sm py-2"
                />
                <button
                  onClick={handleSearch}
                  className="px-5 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-medium hover:bg-[#1a3278] transition-colors flex items-center gap-2 shrink-0"
                >
                  {aiThinking ? (
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <div
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-white animate-bounce"
                          style={{ animationDelay: `${i * 0.15}s` }}
                        />
                      ))}
                    </div>
                  ) : (
                    <>
                      <Search size={14} />
                      <span className="hidden sm:block">Cari</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quick links */}
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {["Mesin Pertanian", "Aplikasi UMKM", "IoT Monitoring", "Robot Industri"].map((tag) => (
                <button
                  key={tag}
                  onClick={() => { setSearchQuery(tag); onNavigate("explore", { query: tag }); }}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-gray-200 text-gray-600 hover:border-[#2563EB]/50 hover:text-[#2563EB] hover:bg-blue-50 transition-all"
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => onNavigate("explore")}
                className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1E3A8A] text-white font-semibold hover:bg-[#1a3278] transition-all shadow-lg shadow-blue-900/20 hover:shadow-xl hover:shadow-blue-900/30 hover:-translate-y-0.5"
              >
                Jelajahi Inovasi
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="py-12 bg-[#1E3A8A] relative overflow-hidden">
        {/* Subtle background pattern for metrics */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#14B8A6] rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {metricsData.map((m, i) => (
              <div 
                key={i} 
                className="text-center group hover:-translate-y-1 transition-transform duration-300"
                style={{ animation: `fade-in-up 0.6s ease-out ${i * 0.15}s both` }}
              >
                <div className="flex justify-center mb-3 text-[#14B8A6] group-hover:scale-110 group-hover:text-white transition-all duration-300">
                  {m.icon}
                </div>
                <div
                  className="text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "36px", fontWeight: 800, lineHeight: 1.1 }}
                >
                  <CountUpStat value={m.value} />
                </div>
                <div className="text-blue-100 text-sm font-medium mt-2 tracking-wide uppercase">{m.label}</div>
                <div className="text-blue-300/70 text-xs mt-1">{m.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-gray-50 relative group/section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-[#14B8A6]/10 text-[#14B8A6] text-xs font-semibold uppercase tracking-wider mb-4">
              Kategori Inovasi
            </span>
            <h2
              className="text-gray-900"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 700 }}
            >
              Jelajahi Berdasarkan Bidang
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {CATEGORIES.map((cat, i) => (
              <button
                key={i}
                onClick={() => onNavigate("explore", { category: cat.label })}
                className="flex flex-col items-center gap-3 p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-lg hover:shadow-teal-500/10 hover:border-teal-100 transition-all duration-500 hover:-translate-y-1 group"
              >
                <div className={`p-3 rounded-xl ${cat.color} border transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3`}>
                  {cat.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-800 text-center">{cat.label}</div>
                  <div className="text-xs text-gray-400 text-center mt-0.5">{cat.count} proyek</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#1E3A8A]/8 text-[#1E3A8A] text-xs font-semibold uppercase tracking-wider mb-4">
                Unggulan
              </span>
              <h2
                className="text-gray-900"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 700 }}
              >
                Inovasi Terpilih
              </h2>
              <p className="text-gray-500 mt-2">Proyek terbaik yang siap dikolaborasikan dengan industri</p>
            </div>
            <button
              onClick={() => onNavigate("explore")}
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:text-[#1E3A8A] transition-colors"
            >
              Lihat Semua <ChevronRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <div className="col-span-1 md:col-span-2 lg:col-span-3">
                <CardSkeleton count={3} />
              </div>
            ) : featuredProjects.length === 0 ? (
              <div className="col-span-3 text-center py-8 text-gray-500">Belum ada proyek yang tersedia.</div>
            ) : featuredProjects.map((project) => (
              <CardComponent key={project.id} project={project} variant="landing" onClick={() => onNavigate("project-detail", project)} />
            ))}
          </div>
        </div>
      </section>

      {/* VokaAI Feature */}
      <section className="py-20 bg-gradient-to-br from-[#1E3A8A] to-[#1e40af] overflow-hidden relative group/ai">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2563EB]/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#14B8A6]/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold uppercase tracking-wider mb-6">
                <Sparkles size={12} className="text-[#14B8A6]" />
                AI-Powered Matchmaking
              </span>
              <h2
                className="text-white mb-6"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 700, lineHeight: 1.1 }}
              >
                Ceritakan Kebutuhan Anda,{" "}
                <span className="text-[#14B8A6]">VokaAI Carikan Solusinya</span>
              </h2>
              <p className="text-blue-200 mb-8" style={{ fontSize: "17px", lineHeight: 1.7 }}>
                VokaAI menggunakan semantic search dan vector database untuk mencocokkan kebutuhan Anda dengan inovasi mahasiswa yang paling relevan dari seluruh Indonesia.
              </p>
              <div className="space-y-4">
                {[
                  "Pencarian berbasis bahasa alami Bahasa Indonesia",
                  "Rekomendasi proyek berdasarkan kemiripan semantik",
                  "Alur fallback otomatis ke pengiriman tiket kebutuhan",
                  "Routing cerdas ke kampus dan prodi yang relevan",
                ].map((f, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#14B8A6] flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle size={12} className="text-white" />
                    </div>
                    <span className="text-blue-100 text-sm">{f}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => onNavigate("explore")}
                className="mt-8 flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#14B8A6] text-white font-semibold hover:bg-[#0d9488] transition-all shadow-lg shadow-teal-900/30 hover:shadow-xl"
              >
                <Sparkles size={16} />
                Coba VokaAI Sekarang
              </button>
            </div>

            {/* Chat Demo */}
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20 p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/10">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#14B8A6] to-[#0d9488] flex items-center justify-center">
                  <Sparkles size={14} className="text-white" />
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">VokaAI Assistant</div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-green-400 text-xs">Online</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-end">
                  <div className="bg-[#2563EB] text-white text-sm rounded-2xl rounded-tr-sm px-4 py-3 max-w-xs">
                    Saya butuh mesin pengupas nanas otomatis untuk industri kecil
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-r from-[#14B8A6] to-[#0d9488] flex items-center justify-center shrink-0 mt-1">
                    <Sparkles size={12} className="text-white" />
                  </div>
                  <div className="bg-white/10 text-white text-sm rounded-2xl rounded-tl-sm px-4 py-3 max-w-xs">
                    Saya menemukan <strong>3 inovasi relevan</strong> untuk kebutuhan Anda! Berikut rekomendasi terbaik:
                  </div>
                </div>
                <div className="ml-10 bg-white/10 rounded-xl p-4 border border-white/10">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-400 to-red-400 flex items-center justify-center shrink-0">
                      <Wrench size={16} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-white text-sm font-semibold">PineaPeel Pro v2.1</div>
                      <div className="text-blue-200 text-xs mt-0.5">Politeknik Negeri Lampung • Teknik Mesin</div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="px-2 py-0.5 rounded-full bg-[#14B8A6]/20 text-[#14B8A6] text-xs font-medium">TRL 6</span>
                        <span className="text-blue-300 text-xs">94% kemiripan</span>
                      </div>
                    </div>
                    <button className="p-1.5 rounded-lg bg-white/10 text-white hover:bg-white/20">
                      <ExternalLink size={12} />
                    </button>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-r from-[#14B8A6] to-[#0d9488] flex items-center justify-center shrink-0 mt-1">
                    <Sparkles size={12} className="text-white" />
                  </div>
                  <div className="bg-white/10 text-white text-sm rounded-2xl rounded-tl-sm px-4 py-3">
                    Apakah Anda ingin menghubungi kaprodi atau melihat lebih banyak pilihan?
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 relative">
                <input
                  readOnly
                  placeholder={typingText ? `Contoh: ${typingText}` : "Ketik kebutuhan Anda..."}
                  className="flex-1 bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm placeholder-blue-300 outline-none focus:border-[#14B8A6] cursor-default"
                />
                <button className="p-2 rounded-xl bg-[#14B8A6] text-white hover:bg-[#0d9488] cursor-default">
                  <ArrowRight size={16} />
                </button>
                {/* Overlay to catch clicks and redirect to explore if needed */}
                <div className="absolute inset-0 cursor-pointer" onClick={() => onNavigate("explore")} title="Coba VokaAI Sekarang"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Scroll Sequence */}
      <HowItWorksScroll />

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-[#14B8A6] to-[#0891b2] relative">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2
            className="text-white mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 700 }}
          >
            Siap Menemukan Inovasi yang Anda Butuhkan?
          </h2>
          <p className="text-teal-100 mb-8 text-lg">
            Bergabunglah dengan ribuan mitra yang sudah berkolaborasi dengan kampus vokasi terbaik Indonesia
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onNavigate("explore")}
              className="px-8 py-4 rounded-full bg-white text-[#0891b2] font-bold hover:shadow-xl transition-all hover:-translate-y-1"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Mulai Eksplorasi
            </button>
            <button
              className="px-8 py-4 rounded-full bg-white/20 text-white font-bold border border-white/30 hover:bg-white/30 transition-all"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Daftarkan Kampus
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
