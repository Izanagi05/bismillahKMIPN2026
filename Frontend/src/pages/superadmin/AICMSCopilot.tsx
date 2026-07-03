import { useState } from "react";
import { SuperadminSidebar } from "../../components/layout/SuperadminSidebar";
import { Sparkles, Image as ImageIcon, FileText, Send, CheckCircle, Layout, ArrowRight, Save, Wand2, Plus, Trash2, Home, Grid, Star, Target } from "lucide-react";

interface AICMSCopilotProps {
  onNavigate: (page: string) => void;
}

export function AICMSCopilot({ onNavigate }: AICMSCopilotProps) {
  const [sidebarCollapsed] = useState(false);
  
  // Tab State
  const [activeTab, setActiveTab] = useState<"ai-tools" | "landing-page-editor" | "about-page-editor">("ai-tools");

  // Text to Action State
  const [cmsInput, setCmsInput] = useState("");
  const [cmsResponses, setCmsResponses] = useState<Array<{ type: "user" | "ai"; text: string }>>([
    { type: "ai", text: "Halo! Saya AI Copilot Anda. Ketik instruksi untuk memodifikasi konten atau layout Landing Page. Contoh: 'Ubah judul hero menjadi Inovasi Vokasi Terdepan'" }
  ]);
  const [cmsLoading, setCmsLoading] = useState(false);

  // News Generator State
  const [newsTopic, setNewsTopic] = useState("");
  const [newsLoading, setNewsLoading] = useState(false);
  const [generatedNews, setGeneratedNews] = useState<string | null>(null);

  // Image Generator State
  const [imagePrompt, setImagePrompt] = useState("");
  const [imageLoading, setImageLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  // --- Manual Editor State ---
  const [heroData, setHeroData] = useState({
    headline: "Inovasi Vokasi untuk Masa Depan",
    subheadline: "Temukan 3.800+ proyek inovatif dari mahasiswa vokasi seluruh Indonesia yang siap berkolaborasi dengan industri.",
    ctaText: "Eksplorasi Proyek",
  });
  
  const [categoryData, setCategoryData] = useState({
    title: "Jelajahi Berdasarkan Bidang",
    subtitle: "Temukan inovasi yang relevan dengan kebutuhan industri Anda.",
    categories: ["Teknologi & IT", "AgriTech", "Manufaktur", "Kesehatan", "Digital Bisnis"]
  });

  const [featuredData, setFeaturedData] = useState({
    title: "Rekomendasi Teratas",
    subtitle: "Proyek inovasi vokasi terbaik bulan ini yang telah melalui kurasi ketat."
  });

  const [howItWorksData, setHowItWorksData] = useState({
    tagline: "Cara Kerja",
    title: "Mudah & Cepat untuk Semua Pihak",
    items: [
      { num: "01", icon: "Search", title: "Cari atau Ceritakan Kebutuhan", desc: "Gunakan searchbar atau VokaAI untuk mencari solusi. Ceritakan kebutuhan dalam bahasa sehari-hari." },
      { num: "02", icon: "Sparkles", title: "AI Merekomendasikan Solusi", desc: "VokaAI mencari inovasi yang paling relevan dari database 3.800+ proyek mahasiswa seluruh Indonesia." },
      { num: "03", icon: "MessageSquare", title: "Hubungi & Kolaborasi", desc: "Kirim pesan langsung ke Kaprodi yang bertanggung jawab untuk memulai proses kolaborasi." }
    ]
  });

  const handleAddHowItWorksItem = () => {
    setHowItWorksData(prev => ({
      ...prev,
      items: [...prev.items, { num: `0${prev.items.length + 1}`, icon: "Sparkles", title: "Langkah Baru", desc: "Deskripsi langkah" }]
    }));
  };

  const handleRemoveHowItWorksItem = (index: number) => {
    setHowItWorksData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }));
  };

  const handleHowItWorksItemChange = (index: number, field: string, value: string) => {
    const newItems = [...howItWorksData.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setHowItWorksData({ ...howItWorksData, items: newItems });
  };

  // --- About Editor State ---
  const [aboutHeroData, setAboutHeroData] = useState({
    title: "Membangun Jembatan antara Inovasi Vokasi & Industri",
    subtitle: "InnoForge hadir sebagai wadah sentralisasi karya dan proyek mahasiswa vokasi se-Indonesia, memastikan inovasi tidak berhenti di ruang kelas, tetapi memberikan dampak nyata bagi masyarakat dan industri.",
    ctaText: "Eksplorasi Proyek"
  });

  const [aboutMissionData, setAboutMissionData] = useState({
    title: "Misi Kami",
    subtitle: "Kami berkomitmen untuk mendorong ekosistem pendidikan vokasi yang lebih adaptif, kolaboratif, dan relevan dengan kebutuhan masa depan.",
    items: [
      { icon: "Lightbulb", title: "Inovasi Berkelanjutan", desc: "Mendokumentasikan dan memamerkan solusi nyata dari mahasiswa vokasi untuk memecahkan masalah industri." },
      { icon: "Users", title: "Kolaborasi Industri", desc: "Membuka peluang kerja sama, pendanaan, dan rekrutmen langsung dari perusahaan terkemuka." },
      { icon: "Target", title: "Pemerataan Akses", desc: "Memberikan visibilitas yang sama bagi seluruh politeknik di Indonesia untuk unjuk gigi di kancah nasional." }
    ]
  });

  const handleAddMissionItem = () => {
    setAboutMissionData(prev => ({
      ...prev,
      items: [...prev.items, { icon: "Target", title: "Misi Baru", desc: "Deskripsi misi baru" }]
    }));
  };

  const handleRemoveMissionItem = (index: number) => {
    setAboutMissionData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }));
  };

  const handleMissionItemChange = (index: number, field: string, value: string) => {
    const newItems = [...aboutMissionData.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setAboutMissionData({ ...aboutMissionData, items: newItems });
  };

  const [aboutValuesData, setAboutValuesData] = useState({
    title: "Mengapa Memilih InnoForge?",
    subtitle: "Platform kami didesain khusus untuk menyoroti keahlian praktis dan terapan yang menjadi ciri khas pendidikan vokasi. Kami mempermudah pencarian talenta dan teknologi tepat guna.",
    items: [
      { icon: "Shield", title: "Kurasi Kualitas", desc: "Setiap proyek telah diverifikasi oleh dosen pembimbing (Kaprodi) untuk menjamin validitas." },
      { icon: "Rocket", title: "Siap Implementasi", desc: "Fokus pada prototype dan produk jadi yang siap di-scale oleh mitra industri." },
      { icon: "Globe", title: "Jangkauan Nasional", desc: "Satu portal untuk ratusan karya dari politeknik di seluruh penjuru Nusantara." }
    ]
  });

  const handleAddValuesItem = () => {
    setAboutValuesData(prev => ({
      ...prev,
      items: [...prev.items, { icon: "Shield", title: "Value Baru", desc: "Deskripsi value baru" }]
    }));
  };

  const handleRemoveValuesItem = (index: number) => {
    setAboutValuesData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }));
  };

  const handleValuesItemChange = (index: number, field: string, value: string) => {
    const newItems = [...aboutValuesData.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setAboutValuesData({ ...aboutValuesData, items: newItems });
  };

  const handleCategoryChange = (index: number, val: string) => {
    const newCats = [...categoryData.categories];
    newCats[index] = val;
    setCategoryData({ ...categoryData, categories: newCats });
  };
  const handleAddCategory = () => setCategoryData({ ...categoryData, categories: [...categoryData.categories, "Kategori Baru"] });
  const handleRemoveCategory = (index: number) => {
    const newCats = categoryData.categories.filter((_, i) => i !== index);
    setCategoryData({ ...categoryData, categories: newCats });
  };

  const handleCmsAction = () => {
    if (!cmsInput.trim()) return;
    const q = cmsInput;
    setCmsResponses((prev) => [...prev, { type: "user", text: q }]);
    setCmsInput("");
    setCmsLoading(true);
    setTimeout(() => {
      setCmsResponses((prev) => [
        ...prev,
        {
          type: "ai",
          text: `✅ Modifikasi selesai! Saya telah memperbarui komponen sesuai perintah "${q}". Perubahan sudah tersimpan di draft Landing Page.`,
        },
      ]);
      setCmsLoading(false);
    }, 1500);
  };

  const handleGenerateNews = () => {
    if (!newsTopic.trim()) return;
    setNewsLoading(true);
    setTimeout(() => {
      setGeneratedNews(
        `Berita Terbaru: ${newsTopic}\n\nDalam langkah besar menuju masa depan pendidikan vokasi, institusi di seluruh Indonesia terus berinovasi untuk menciptakan solusi yang relevan dengan kebutuhan industri masa kini. Melalui inisiatif terbaru ini, mahasiswa tidak hanya belajar teori, tetapi juga terlibat langsung dalam pengembangan proyek berbasis teknologi canggih yang siap diimplementasikan secara komersial.\n\n"Ini adalah bukti nyata bahwa pendidikan vokasi adalah ujung tombak kemajuan teknologi terapan di Indonesia," ungkap seorang pakar industri. Kolaborasi erat antara dunia akademik dan sektor swasta diharapkan dapat terus mendorong lahirnya talenta unggul yang siap bersaing di kancah global.`
      );
      setNewsLoading(false);
    }, 2000);
  };

  const handleGenerateImage = () => {
    if (!imagePrompt.trim()) return;
    setImageLoading(true);
    setTimeout(() => {
      setGeneratedImage(`https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80`);
      setImageLoading(false);
    }, 2500);
  };

  const cardStyle = "bg-white rounded-2xl border border-gray-200 shadow-sm p-6";
  const inputStyle = "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#14B8A6] focus:ring-4 focus:ring-teal-50";

  return (
    <div className="flex h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <SuperadminSidebar activePage="superadmin-ai-cms" onNavigate={onNavigate} sidebarCollapsed={sidebarCollapsed} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 pt-4 shrink-0 flex flex-col gap-4">
          <div className="flex justify-between items-center w-full">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles size={18} className="text-[#14B8A6]" />
                <h1 className="text-gray-900 font-bold text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  AI CMS Copilot
                </h1>
              </div>
              <p className="text-gray-400 text-xs">Kelola konten portal publik secara otomatis atau manual.</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50 text-blue-600 text-sm font-medium hover:bg-blue-100 transition-colors">
              <Save size={16} /> Publikasikan Perubahan
            </button>
          </div>
          
          {/* Tabs */}
          <div className="flex gap-6 border-b border-gray-100 w-full mt-2">
            <button 
              onClick={() => setActiveTab("ai-tools")}
              className={`pb-3 text-sm font-medium transition-colors border-b-2 flex items-center gap-2 ${activeTab === "ai-tools" ? "border-[#14B8A6] text-[#14B8A6]" : "border-transparent text-gray-500 hover:text-gray-700"}`}
            >
              <Sparkles size={16} /> AI Assistant
            </button>
            <button 
              onClick={() => setActiveTab("landing-page-editor")}
              className={`pb-3 text-sm font-medium transition-colors border-b-2 flex items-center gap-2 ${activeTab === "landing-page-editor" ? "border-[#14B8A6] text-[#14B8A6]" : "border-transparent text-gray-500 hover:text-gray-700"}`}
            >
              <Layout size={16} /> Landing Page Editor
            </button>
            <button 
              onClick={() => setActiveTab("about-page-editor")}
              className={`pb-3 text-sm font-medium transition-colors border-b-2 flex items-center gap-2 ${activeTab === "about-page-editor" ? "border-[#14B8A6] text-[#14B8A6]" : "border-transparent text-gray-500 hover:text-gray-700"}`}
            >
              <FileText size={16} /> Tentang Editor
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === "ai-tools" ? (
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
              {/* Left Column: Text-to-Action CMS */}
              <div className="bg-gradient-to-br from-[#0F1729] to-[#1E3A8A] rounded-2xl border border-blue-900/50 shadow-lg flex flex-col h-[500px]">
                <div className="p-5 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                      <Layout size={20} className="text-[#14B8A6]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Text-to-Action CMS</h3>
                      <p className="text-blue-200 text-xs mt-0.5">Ubah layout & teks Landing Page via prompt</p>
                    </div>
                  </div>
                </div>
                
                {/* Chat Interface */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  {cmsResponses.map((msg, i) => (
                    <div key={i} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        msg.type === "user" 
                          ? "bg-blue-600 text-white rounded-br-none" 
                          : "bg-white/10 text-blue-50 border border-white/10 rounded-bl-none"
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {cmsLoading && (
                    <div className="flex justify-start">
                      <div className="bg-white/10 border border-white/10 rounded-2xl rounded-bl-none px-4 py-3 flex gap-1.5 items-center h-10">
                        {[0, 1, 2].map((i) => (
                          <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-white/10 bg-black/20">
                  <div className="flex gap-2">
                    <input
                      value={cmsInput}
                      onChange={(e) => setCmsInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleCmsAction()}
                      placeholder="Contoh: 'Ganti banner utama dengan tema AgriTech'"
                      className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white text-sm placeholder-blue-300/50 outline-none focus:border-[#14B8A6] transition-colors"
                    />
                    <button 
                      onClick={handleCmsAction}
                      disabled={!cmsInput.trim() || cmsLoading}
                      className="w-12 flex items-center justify-center rounded-xl bg-[#14B8A6] text-white hover:bg-[#0d9488] transition-colors disabled:opacity-50"
                    >
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Content Generators */}
              <div className="space-y-6">
                {/* AI News Generator */}
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
                      <FileText size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>AI News Generator</h3>
                      <p className="text-gray-500 text-xs mt-0.5">Tulis artikel berita vokasi secara instan</p>
                    </div>
                  </div>

                  {!generatedNews ? (
                    <div className="space-y-3">
                      <textarea
                        value={newsTopic}
                        onChange={(e) => setNewsTopic(e.target.value)}
                        placeholder="Masukkan instruksi singkat... (Misal: Tulis artikel tentang prestasi mahasiswa PENS di kontes robotika nasional)"
                        className="w-full h-24 px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-purple-500 resize-none"
                      />
                      <button
                        onClick={handleGenerateNews}
                        disabled={!newsTopic.trim() || newsLoading}
                        className="w-full py-3 rounded-xl bg-purple-600 text-white text-sm font-semibold hover:bg-purple-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        {newsLoading ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Generating...</> : <><Wand2 size={16} /> Generate Artikel</>}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl text-sm text-gray-700 whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
                        {generatedNews}
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => { setGeneratedNews(null); setNewsTopic(""); }} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-xs font-semibold hover:bg-gray-50">Tulis Ulang</button>
                        <button className="flex-1 py-2.5 rounded-xl bg-purple-600 text-white text-xs font-semibold hover:bg-purple-700 flex items-center justify-center gap-2"><CheckCircle size={14} /> Gunakan Artikel</button>
                      </div>
                    </div>
                  )}
                </div>

                {/* AI Image Generation */}
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                      <ImageIcon size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>AI Image Generation</h3>
                      <p className="text-gray-500 text-xs mt-0.5">Buat ilustrasi cover berita dengan DALL-E</p>
                    </div>
                  </div>

                  <div className="flex gap-2 mb-4">
                    <input
                      value={imagePrompt}
                      onChange={(e) => setImagePrompt(e.target.value)}
                      placeholder="Contoh: 'Robot canggih di lab kampus vokasi, gaya photorealistic'"
                      className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-amber-500"
                    />
                    <button
                      onClick={handleGenerateImage}
                      disabled={!imagePrompt.trim() || imageLoading}
                      className="px-4 py-2.5 rounded-xl bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600 transition-colors disabled:opacity-50 flex items-center justify-center min-w-[120px]"
                    >
                      {imageLoading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : "Generate"}
                    </button>
                  </div>

                  {generatedImage && !imageLoading && (
                    <div className="space-y-3 animate-fade-in">
                      <div className="relative rounded-xl overflow-hidden aspect-video border border-gray-100">
                        <img src={generatedImage} alt="AI Generated" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end p-4">
                          <button className="flex items-center gap-2 text-white text-xs font-semibold bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-lg hover:bg-white/30">
                            <CheckCircle size={14} /> Jadikan Cover
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                  {!generatedImage && !imageLoading && (
                    <div className="aspect-video rounded-xl border border-dashed border-gray-200 bg-gray-50 flex flex-col items-center justify-center text-gray-400">
                      <ImageIcon size={32} className="mb-2 opacity-50" />
                      <span className="text-xs font-medium">Preview Gambar</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : activeTab === "landing-page-editor" ? (
            /* Landing Page Editor UI */
            <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Landing Page Editor</h2>
                <p className="text-gray-500 text-sm mt-1">Ubah konten statis halaman utama secara manual tanpa coding.</p>
              </div>

              {/* Hero Section Editor */}
              <div className={cardStyle}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Home size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Hero Section</h3>
                    <p className="text-gray-500 text-xs mt-0.5">Edit banner utama di Landing Page</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Headline</label>
                    <input 
                      value={heroData.headline}
                      onChange={(e) => setHeroData({ ...heroData, headline: e.target.value })}
                      className={inputStyle}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Sub-headline</label>
                    <textarea 
                      value={heroData.subheadline}
                      onChange={(e) => setHeroData({ ...heroData, subheadline: e.target.value })}
                      className={`${inputStyle} h-24 resize-none`}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Teks Tombol CTA</label>
                      <input 
                        value={heroData.ctaText}
                        onChange={(e) => setHeroData({ ...heroData, ctaText: e.target.value })}
                        className={inputStyle}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Background Image</label>
                      <input 
                        type="file"
                        className="w-full text-sm file:mr-4 file:rounded-xl file:border-0 file:bg-gray-100 file:px-4 file:py-2.5 file:text-gray-700 hover:file:bg-gray-200"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Categories Section Editor */}
              <div className={cardStyle}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#14B8A6] flex items-center justify-center">
                    <Grid size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Categories Section</h3>
                    <p className="text-gray-500 text-xs mt-0.5">Edit daftar bidang inovasi</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Judul Section</label>
                    <input 
                      value={categoryData.title}
                      onChange={(e) => setCategoryData({ ...categoryData, title: e.target.value })}
                      className={inputStyle}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Sub-judul Section</label>
                    <input 
                      value={categoryData.subtitle}
                      onChange={(e) => setCategoryData({ ...categoryData, subtitle: e.target.value })}
                      className={inputStyle}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 mt-4">Daftar Kategori</label>
                    <div className="space-y-2">
                      {categoryData.categories.map((cat, i) => (
                        <div key={i} className="flex gap-2 items-center">
                          <input 
                            value={cat}
                            onChange={(e) => handleCategoryChange(i, e.target.value)}
                            className={inputStyle}
                          />
                          <button 
                            onClick={() => handleRemoveCategory(i)}
                            className="p-3 text-red-400 hover:bg-red-50 hover:text-red-500 rounded-xl transition-colors shrink-0"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      ))}
                    </div>
                    <button 
                      onClick={handleAddCategory}
                      className="mt-3 flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-dashed border-gray-300 text-gray-500 hover:bg-gray-50 hover:border-gray-400 transition-colors text-sm font-medium"
                    >
                      <Plus size={16} /> Tambah Kategori
                    </button>
                  </div>
                </div>
              </div>

              {/* Featured Section Editor */}
              <div className={cardStyle}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                    <Star size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Featured Section</h3>
                    <p className="text-gray-500 text-xs mt-0.5">Edit teks bagian rekomendasi teratas</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Judul Section</label>
                    <input 
                      value={featuredData.title}
                      onChange={(e) => setFeaturedData({ ...featuredData, title: e.target.value })}
                      className={inputStyle}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Sub-judul Section</label>
                    <input 
                      value={featuredData.subtitle}
                      onChange={(e) => setFeaturedData({ ...featuredData, subtitle: e.target.value })}
                      className={inputStyle}
                    />
                  </div>
                </div>
              </div>

              {/* Cara Kerja Section Editor */}
              <div className={cardStyle}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                    <Wand2 size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Cara Kerja Section</h3>
                    <p className="text-gray-500 text-xs mt-0.5">Edit teks bagian langkah penggunaan / alur</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Tagline (Label Kecil)</label>
                    <input 
                      value={howItWorksData.tagline}
                      onChange={(e) => setHowItWorksData({ ...howItWorksData, tagline: e.target.value })}
                      className={inputStyle}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Judul Utama Section</label>
                    <input 
                      value={howItWorksData.title}
                      onChange={(e) => setHowItWorksData({ ...howItWorksData, title: e.target.value })}
                      className={inputStyle}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 mt-4">Langkah / Cara Kerja</label>
                    <div className="space-y-4">
                      {howItWorksData.items.map((item, i) => (
                        <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex gap-4 items-start relative group">
                          <button 
                            onClick={() => handleRemoveHowItWorksItem(i)}
                            className="absolute -top-2 -right-2 w-7 h-7 bg-red-100 text-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white"
                          >
                            <Trash2 size={14} />
                          </button>
                          
                          <div className="flex-1 space-y-3">
                            <div className="flex gap-4">
                              <div className="w-1/4">
                                <label className="block text-xs font-medium text-gray-600 mb-1">Nomor</label>
                                <input 
                                  value={item.num}
                                  onChange={(e) => handleHowItWorksItemChange(i, "num", e.target.value)}
                                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-teal-50"
                                />
                              </div>
                              <div className="w-1/4">
                                <label className="block text-xs font-medium text-gray-600 mb-1">Icon</label>
                                <select 
                                  value={item.icon}
                                  onChange={(e) => handleHowItWorksItemChange(i, "icon", e.target.value)}
                                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-teal-50"
                                >
                                  <option value="Search">Search</option>
                                  <option value="Sparkles">Sparkles</option>
                                  <option value="MessageSquare">MessageSquare</option>
                                  <option value="Lightbulb">Lightbulb</option>
                                  <option value="Target">Target</option>
                                  <option value="Rocket">Rocket</option>
                                </select>
                              </div>
                              <div className="w-2/4">
                                <label className="block text-xs font-medium text-gray-600 mb-1">Judul Langkah</label>
                                <input 
                                  value={item.title}
                                  onChange={(e) => handleHowItWorksItemChange(i, "title", e.target.value)}
                                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-teal-50"
                                />
                              </div>
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-600 mb-1">Deskripsi</label>
                              <textarea 
                                value={item.desc}
                                onChange={(e) => handleHowItWorksItemChange(i, "desc", e.target.value)}
                                className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-teal-50 h-16 resize-none"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button 
                      onClick={handleAddHowItWorksItem}
                      className="mt-4 flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-dashed border-gray-300 text-gray-500 hover:bg-gray-50 hover:border-gray-400 transition-colors text-sm font-medium"
                    >
                      <Plus size={16} /> Tambah Langkah
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* About Page Editor UI */
            <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Tentang Page Editor</h2>
                <p className="text-gray-500 text-sm mt-1">Ubah konten statis halaman Tentang Kami (About) secara manual tanpa coding.</p>
              </div>

              {/* Hero About Editor */}
              <div className={cardStyle}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Home size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Hero Section</h3>
                    <p className="text-gray-500 text-xs mt-0.5">Edit banner utama di halaman Tentang Kami</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Judul</label>
                    <input 
                      value={aboutHeroData.title}
                      onChange={(e) => setAboutHeroData({ ...aboutHeroData, title: e.target.value })}
                      className={inputStyle}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Sub-judul / Deskripsi</label>
                    <textarea 
                      value={aboutHeroData.subtitle}
                      onChange={(e) => setAboutHeroData({ ...aboutHeroData, subtitle: e.target.value })}
                      className={`${inputStyle} h-24 resize-none`}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Teks Tombol CTA</label>
                    <input 
                      value={aboutHeroData.ctaText}
                      onChange={(e) => setAboutHeroData({ ...aboutHeroData, ctaText: e.target.value })}
                      className={inputStyle}
                    />
                  </div>
                </div>
              </div>

              {/* Mission Section Editor */}
              <div className={cardStyle}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#14B8A6] flex items-center justify-center">
                    <Target size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Misi Section</h3>
                    <p className="text-gray-500 text-xs mt-0.5">Edit teks bagian Misi Kami</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Judul Section</label>
                    <input 
                      value={aboutMissionData.title}
                      onChange={(e) => setAboutMissionData({ ...aboutMissionData, title: e.target.value })}
                      className={inputStyle}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Deskripsi Singkat</label>
                    <textarea 
                      value={aboutMissionData.subtitle}
                      onChange={(e) => setAboutMissionData({ ...aboutMissionData, subtitle: e.target.value })}
                      className={`${inputStyle} h-24 resize-none`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 mt-4">Card Misi</label>
                    <div className="space-y-4">
                      {aboutMissionData.items.map((item, i) => (
                        <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex gap-4 items-start relative group">
                          <button 
                            onClick={() => handleRemoveMissionItem(i)}
                            className="absolute -top-2 -right-2 w-7 h-7 bg-red-100 text-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white"
                          >
                            <Trash2 size={14} />
                          </button>
                          
                          <div className="flex-1 space-y-3">
                            <div className="flex gap-4">
                              <div className="w-1/3">
                                <label className="block text-xs font-medium text-gray-600 mb-1">Icon</label>
                                <select 
                                  value={item.icon}
                                  onChange={(e) => handleMissionItemChange(i, "icon", e.target.value)}
                                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-teal-50"
                                >
                                  <option value="Lightbulb">Lightbulb</option>
                                  <option value="Users">Users</option>
                                  <option value="Target">Target</option>
                                  <option value="Shield">Shield</option>
                                  <option value="Rocket">Rocket</option>
                                  <option value="Globe">Globe</option>
                                  <option value="Award">Award</option>
                                  <option value="Sparkles">Sparkles</option>
                                </select>
                              </div>
                              <div className="w-2/3">
                                <label className="block text-xs font-medium text-gray-600 mb-1">Judul Card</label>
                                <input 
                                  value={item.title}
                                  onChange={(e) => handleMissionItemChange(i, "title", e.target.value)}
                                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-teal-50"
                                />
                              </div>
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-600 mb-1">Deskripsi</label>
                              <textarea 
                                value={item.desc}
                                onChange={(e) => handleMissionItemChange(i, "desc", e.target.value)}
                                className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-teal-50 h-16 resize-none"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button 
                      onClick={handleAddMissionItem}
                      className="mt-4 flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-dashed border-gray-300 text-gray-500 hover:bg-gray-50 hover:border-gray-400 transition-colors text-sm font-medium"
                    >
                      <Plus size={16} /> Tambah Card Misi
                    </button>
                  </div>
                </div>
              </div>

              {/* Values Section Editor */}
              <div className={cardStyle}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                    <Star size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Values Section</h3>
                    <p className="text-gray-500 text-xs mt-0.5">Edit teks bagian Mengapa Memilih Kami</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Judul Section</label>
                    <input 
                      value={aboutValuesData.title}
                      onChange={(e) => setAboutValuesData({ ...aboutValuesData, title: e.target.value })}
                      className={inputStyle}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Deskripsi Singkat</label>
                    <textarea 
                      value={aboutValuesData.subtitle}
                      onChange={(e) => setAboutValuesData({ ...aboutValuesData, subtitle: e.target.value })}
                      className={`${inputStyle} h-24 resize-none`}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Gambar 1</label>
                      <input 
                        type="file"
                        className="w-full text-sm file:mr-4 file:rounded-xl file:border-0 file:bg-gray-100 file:px-4 file:py-2.5 file:text-gray-700 hover:file:bg-gray-200"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Gambar 2</label>
                      <input 
                        type="file"
                        className="w-full text-sm file:mr-4 file:rounded-xl file:border-0 file:bg-gray-100 file:px-4 file:py-2.5 file:text-gray-700 hover:file:bg-gray-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 mt-4">Card Value / Mengapa Kami</label>
                    <div className="space-y-4">
                      {aboutValuesData.items.map((item, i) => (
                        <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex gap-4 items-start relative group">
                          <button 
                            onClick={() => handleRemoveValuesItem(i)}
                            className="absolute -top-2 -right-2 w-7 h-7 bg-red-100 text-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white"
                          >
                            <Trash2 size={14} />
                          </button>
                          
                          <div className="flex-1 space-y-3">
                            <div className="flex gap-4">
                              <div className="w-1/3">
                                <label className="block text-xs font-medium text-gray-600 mb-1">Icon</label>
                                <select 
                                  value={item.icon}
                                  onChange={(e) => handleValuesItemChange(i, "icon", e.target.value)}
                                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-teal-50"
                                >
                                  <option value="Lightbulb">Lightbulb</option>
                                  <option value="Users">Users</option>
                                  <option value="Target">Target</option>
                                  <option value="Shield">Shield</option>
                                  <option value="Rocket">Rocket</option>
                                  <option value="Globe">Globe</option>
                                  <option value="Award">Award</option>
                                  <option value="Sparkles">Sparkles</option>
                                </select>
                              </div>
                              <div className="w-2/3">
                                <label className="block text-xs font-medium text-gray-600 mb-1">Judul Card</label>
                                <input 
                                  value={item.title}
                                  onChange={(e) => handleValuesItemChange(i, "title", e.target.value)}
                                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-teal-50"
                                />
                              </div>
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-600 mb-1">Deskripsi</label>
                              <textarea 
                                value={item.desc}
                                onChange={(e) => handleValuesItemChange(i, "desc", e.target.value)}
                                className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-teal-50 h-16 resize-none"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button 
                      onClick={handleAddValuesItem}
                      className="mt-4 flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-dashed border-gray-300 text-gray-500 hover:bg-gray-50 hover:border-gray-400 transition-colors text-sm font-medium"
                    >
                      <Plus size={16} /> Tambah Card Value
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

