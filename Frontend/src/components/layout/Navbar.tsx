import { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Beranda", page: "landing" },
    { label: "Eksplorasi", page: "explore" },
    { label: "Tentang", page: "about" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => onNavigate("landing")}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] flex items-center justify-center shadow-lg group-hover:shadow-blue-200 transition-shadow">
              <span className="text-white text-xs font-bold">IF</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[#1E3A8A] font-bold tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "15px" }}>
                InnoForge
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => onNavigate(link.page)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  currentPage === link.page
                    ? "bg-[#1E3A8A]/10 text-[#1E3A8A]"
                    : "text-gray-600 hover:text-[#1E3A8A] hover:bg-gray-50"
                }`}
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-[#14B8A6] to-[#0d9488] text-white shadow-sm hover:shadow-md hover:shadow-teal-200 transition-all"
              style={{ fontFamily: "'Inter', sans-serif" }}
              onClick={() => onNavigate("explore")}
            >
              <Sparkles size={14} />
              Tanya VokaAI
            </button>
            <button
              className="px-4 py-2 rounded-full text-sm font-medium bg-[#1E3A8A] text-white hover:bg-[#1a3278] transition-colors shadow-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Masuk
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => { onNavigate(link.page); setMobileOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                currentPage === link.page
                  ? "bg-[#1E3A8A]/10 text-[#1E3A8A]"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-3 flex gap-2">
            <button
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-medium bg-gradient-to-r from-[#14B8A6] to-[#0d9488] text-white"
              onClick={() => { onNavigate("explore"); setMobileOpen(false); }}
            >
              <Sparkles size={14} />
              Tanya VokaAI
            </button>
            <button className="flex-1 py-2.5 rounded-full text-sm font-medium bg-[#1E3A8A] text-white">
              Masuk
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

