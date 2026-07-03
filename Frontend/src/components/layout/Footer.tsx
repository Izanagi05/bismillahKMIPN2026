interface FooterProps {
  onNavigate: (page: string, data?: any) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0F1729] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div 
                className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] flex items-center justify-center cursor-pointer"
                onClick={() => onNavigate("landing")}
              >
                <span className="text-white text-xs font-bold">IF</span>
              </div>
              <div className="cursor-pointer" onClick={() => onNavigate("landing")}>
                <div className="text-white font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>InnoForge</div>
                <div className="text-[#14B8A6] text-xs font-semibold tracking-wider">PLATFORM INOVASI VOKASI</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Menghubungkan inovasi kampus vokasi dengan kebutuhan nyata bangsa Indonesia.
            </p>
          </div>
          {[
            { 
              title: "Platform", 
              links: [
                { label: "Tentang Kami", page: "about" }, 
                { label: "Cara Kerja", page: "landing" }, 
                { label: "Kebijakan Privasi", page: "landing" }, 
                { label: "Syarat & Ketentuan", page: "landing" }
              ] 
            },
            { 
              title: "Eksplorasi", 
              links: [
                { label: "Semua Inovasi", page: "explore" }, 
                { label: "Kategori", page: "explore" }, 
                { label: "Politeknik", page: "landing" }, 
                { label: "TRL/PML Guide", page: "landing" }
              ] 
            },
            { 
              title: "Ekosistem", 
              links: [
                { label: "Daftarkan Kampus", page: "login" }, 
                { label: "Partnership", page: "login" }, 
                { label: "API Docs", page: "landing" }, 
                { label: "Kontak", page: "landing" }
              ] 
            },
          ].map((col) => (
            <div key={col.title}>
              <div className="text-white font-semibold mb-4 text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {col.title}
              </div>
              <div className="space-y-2.5">
                {col.links.map((link) => (
                  <div 
                    key={link.label} 
                    onClick={() => onNavigate(link.page)}
                    className="text-gray-400 text-sm hover:text-white cursor-pointer transition-colors"
                  >
                    {link.label}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-gray-500 text-sm">
            © 2024 InnoForge. Dipersembahkan untuk kemajuan vokasi nasional.
          </div>
          <div className="flex items-center gap-3">
            <span className="text-gray-500 text-xs">Didukung oleh</span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 text-xs font-medium">Kemendikbudristek</span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 text-xs font-medium">Dirjen Vokasi</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
