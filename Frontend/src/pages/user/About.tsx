import { ArrowRight, Lightbulb, Target, Users, Shield, Rocket, Globe } from "lucide-react";

interface AboutProps {
  onNavigate: (page: string) => void;
}

export function About({ onNavigate }: AboutProps) {
  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1E3A8A] to-[#1e40af] py-24 relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -left-24 w-64 h-64 bg-[#14B8A6]/20 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="px-4 py-1.5 rounded-full bg-white/10 text-blue-200 text-sm font-semibold tracking-wider uppercase mb-6 inline-block border border-white/20">
            Tentang Kami
          </span>
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Membangun Jembatan antara <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-[#14B8A6]">Inovasi Vokasi</span> & Industri
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10 leading-relaxed">
            InnoForge hadir sebagai wadah sentralisasi karya dan proyek mahasiswa vokasi se-Indonesia, 
            memastikan inovasi tidak berhenti di ruang kelas, tetapi memberikan dampak nyata bagi masyarakat dan industri.
          </p>
          <button
            onClick={() => onNavigate("explore")}
            className="bg-white text-[#1E3A8A] px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 mx-auto"
          >
            Eksplorasi Proyek <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Misi Kami</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kami berkomitmen untuk mendorong ekosistem pendidikan vokasi yang lebih adaptif, kolaboratif, dan relevan dengan kebutuhan masa depan.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Lightbulb className="w-8 h-8 text-amber-500" />,
                title: "Inovasi Berkelanjutan",
                desc: "Mendokumentasikan dan memamerkan solusi nyata dari mahasiswa vokasi untuk memecahkan masalah industri."
              },
              {
                icon: <Users className="w-8 h-8 text-blue-500" />,
                title: "Kolaborasi Industri",
                desc: "Membuka peluang kerja sama, pendanaan, dan rekrutmen langsung dari perusahaan terkemuka."
              },
              {
                icon: <Target className="w-8 h-8 text-teal-500" />,
                title: "Pemerataan Akses",
                desc: "Memberikan visibilitas yang sama bagi seluruh politeknik di Indonesia untuk unjuk gigi di kancah nasional."
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-50 transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values / Why Us */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Mengapa Memilih InnoForge?
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Platform kami didesain khusus untuk menyoroti keahlian praktis dan terapan yang menjadi ciri khas pendidikan vokasi. Kami mempermudah pencarian talenta dan teknologi tepat guna.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: <Shield size={24} className="text-[#1E3A8A]" />, title: "Kurasi Kualitas", text: "Setiap proyek telah diverifikasi oleh dosen pembimbing (Kaprodi) untuk menjamin validitas." },
                  { icon: <Rocket size={24} className="text-[#14B8A6]" />, title: "Siap Implementasi", text: "Fokus pada prototype dan produk jadi yang siap di-scale oleh mitra industri." },
                  { icon: <Globe size={24} className="text-amber-500" />, title: "Jangkauan Nasional", text: "Satu portal untuk ratusan karya dari politeknik di seluruh penjuru Nusantara." }
                ].map((val, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="p-3 bg-gray-50 rounded-lg shrink-0">
                      {val.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{val.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{val.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:w-1/2 relative">
              <div className="aspect-square bg-gradient-to-tr from-blue-100 to-teal-50 rounded-3xl relative border border-gray-100 shadow-xl p-8 flex items-center justify-center">
                 <div className="grid grid-cols-2 gap-6 w-full h-[90%] relative">
                    <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=400&fit=crop" className="w-full h-full object-cover rounded-2xl shadow-lg -translate-y-4 hover:scale-[1.02] transition-transform duration-300" alt="Team 1" />
                    <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=400&fit=crop" className="w-full h-full object-cover rounded-2xl shadow-lg translate-y-4 hover:scale-[1.02] transition-transform duration-300" alt="Team 2" />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer CTA */}
      <section className="bg-gray-900 py-20 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Siap Untuk Berkolaborasi?</h2>
          <p className="text-gray-400 mb-8">
            Temukan inovasi yang sesuai dengan kebutuhan perusahaan Anda atau jadilah bagian dari revolusi pendidikan vokasi.
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => onNavigate("explore")}
              className="bg-[#14B8A6] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#0d9488] transition-colors"
            >
              Cari Proyek
            </button>
            <button
              onClick={() => onNavigate("login")}
              className="bg-white/10 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/20 transition-colors border border-white/20"
            >
              Masuk sebagai Mitra
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
