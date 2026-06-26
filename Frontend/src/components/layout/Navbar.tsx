import { useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isDark: boolean;
  onToggleDark: () => void;
}

export function Navbar({ currentPage, onNavigate, isDark, onToggleDark }: NavbarProps) {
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
              <span
                className="text-[#1E3A8A] font-bold tracking-tight"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "15px" }}
              >
                InnoForge
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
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

          {/* Dark Mode Toggle — Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onToggleDark}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:bg-gray-100 group"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {/* Pill */}
              <div
                className="relative w-11 h-6 rounded-full flex items-center transition-colors duration-300"
                style={{ backgroundColor: isDark ? "#313131" : "#e5e7eb" }}
              >
                {/* Knob */}
                <div
                  className="absolute rounded-full bg-white shadow flex items-center justify-center transition-all duration-300"
                  style={{
                    width: "18px",
                    height: "18px",
                    left: isDark ? "22px" : "3px",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.25)",
                  }}
                >
                  {isDark
                    ? <Moon size={10} className="text-[#313131]" />
                    : <Sun size={10} className="text-amber-500" />
                  }
                </div>
              </div>
              {/* Label */}
              <span
                className="text-xs font-semibold"
                style={{ color: "#313131" }}
              >
                {isDark ? "Dark" : "Light"}
              </span>
            </button>
          </div>

          {/* Mobile hamburger */}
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
          <div className="pt-3 border-t border-gray-100">
            <button
              onClick={onToggleDark}
              className="w-full flex items-center justify-center gap-3 py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-gray-50"
              style={{ color: "#313131" }}
            >
              <div
                className="relative w-11 h-6 rounded-full flex items-center transition-colors duration-300"
                style={{ backgroundColor: isDark ? "#313131" : "#e5e7eb" }}
              >
                <div
                  className="absolute rounded-full bg-white shadow flex items-center justify-center transition-all duration-300"
                  style={{ width: "18px", height: "18px", left: isDark ? "22px" : "3px" }}
                >
                  {isDark
                    ? <Moon size={10} className="text-[#313131]" />
                    : <Sun size={10} className="text-amber-500" />
                  }
                </div>
              </div>
              {isDark ? "Mode Gelap Aktif" : "Mode Terang Aktif"}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
