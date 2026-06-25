import { useState } from "react";
import { SuperadminSidebar } from "../../components/layout/SuperadminSidebar";
import { Sparkles, Image as ImageIcon, FileText, Send, CheckCircle, Layout, ArrowRight, Save, Wand2 } from "lucide-react";

interface AICMSCopilotProps {
  onNavigate: (page: string) => void;
}

export function AICMSCopilot({ onNavigate }: AICMSCopilotProps) {
  const [sidebarCollapsed] = useState(false);
  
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
      // Mocking DALL-E generation with a placeholder image relevant to the topic
      setGeneratedImage(`https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80`);
      setImageLoading(false);
    }, 2500);
  };

  return (
    <div className="flex h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <SuperadminSidebar activePage="superadmin-ai-cms" onNavigate={onNavigate} sidebarCollapsed={sidebarCollapsed} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 shrink-0 flex justify-between items-center">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles size={18} className="text-[#14B8A6]" />
              <h1 className="text-gray-900 font-bold text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                AI CMS Copilot
              </h1>
            </div>
            <p className="text-gray-400 text-xs">Kelola konten portal publik secara otomatis dengan kecerdasan buatan.</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50 text-blue-600 text-sm font-medium hover:bg-blue-100 transition-colors">
            <Save size={16} /> Publikasikan Semua Perubahan
          </button>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
            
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
        </div>
      </div>
    </div>
  );
}
