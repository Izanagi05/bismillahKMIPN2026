import { useState } from "react";
import { Mail, Key, ArrowRight, ShieldCheck, Building2, GraduationCap, Eye, EyeOff } from "lucide-react";

interface LoginProps {
  onNavigate: (page: string) => void;
  onLoginSuccess: () => void;
}

export function Login({ onNavigate, onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDemoFill = (role: "superadmin" | "campus-admin" | "kaprodi") => {
    setPassword("password123");
    if (role === "superadmin") setEmail("superadmin@innoforge.id");
    if (role === "campus-admin") setEmail("admin@polban.ac.id");
    if (role === "kaprodi") setEmail("kaprodi@polban.ac.id");
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Email dan Password wajib diisi");
      return;
    }

    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      setLoading(false);
      if (email.includes("superadmin")) {
        onLoginSuccess();
        onNavigate("superadmin");
      } else if (email.includes("admin")) {
        onLoginSuccess();
        onNavigate("campus-admin");
      } else if (email.includes("kaprodi")) {
        onLoginSuccess();
        onNavigate("kaprodi");
      } else {
        setError("Kredensial tidak valid. Gunakan email demo.");
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#0B132B] flex items-center justify-center p-6 relative overflow-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      
      {/* Decorative Gradients for background */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[60%] rounded-full bg-[#2563EB] mix-blend-screen filter blur-[120px] opacity-30 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[50%] rounded-full bg-[#14B8A6] mix-blend-screen filter blur-[120px] opacity-20" />
      </div>

      <div className="w-full max-w-[420px] relative z-10">
        
        {/* Back to Public link */}
        <button 
          onClick={() => onNavigate("landing")} 
          className="absolute -top-12 left-0 text-xs font-semibold text-blue-200 hover:text-white transition-colors flex items-center gap-1"
        >
          &larr; Kembali ke Publik
        </button>

        {/* The Card */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 sm:p-10 border border-white/20">
          
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] flex items-center justify-center shadow-lg shadow-blue-500/20 mb-4">
              <span className="text-white text-xl font-bold">IF</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              InnoForge Login
            </h1>
            <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
              Masuk untuk mengelola inovasi dan<br/> kolaborasi vokasi.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600 font-medium flex items-center gap-2">
              <ShieldCheck size={16} className="shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email Akses</label>
              <div className="relative group">
                <Mail size={18} className="absolute left-3.5 top-3 text-gray-400 group-focus-within:text-[#2563EB] transition-colors" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(""); }}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/10 transition-all bg-gray-50/50 focus:bg-white text-sm"
                  placeholder="admin@institusi.ac.id"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-gray-700">Password</label>
                <a href="#" className="text-xs font-medium text-[#2563EB] hover:text-blue-800 transition-colors">Lupa Password?</a>
              </div>
              <div className="relative group">
                <Key size={18} className="absolute left-3.5 top-3 text-gray-400 group-focus-within:text-[#2563EB] transition-colors" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(""); }}
                  className="w-full pl-10 pr-12 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/10 transition-all bg-gray-50/50 focus:bg-white text-sm tracking-wide"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 mt-2 rounded-xl bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white font-semibold text-sm hover:shadow-lg hover:shadow-blue-500/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Mengautentikasi...
                </span>
              ) : (
                <>
                  Masuk ke Sistem
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Demo Helper */}
          <div className="mt-8 pt-6 border-t border-gray-100">
            <p className="text-[10px] text-gray-400 font-medium mb-3 text-center uppercase tracking-wider">Akses Cepat (Mode Demo)</p>
            <div className="flex justify-center gap-2">
              <button onClick={() => handleDemoFill("superadmin")} className="px-3 py-2 rounded-lg bg-gray-50 hover:bg-blue-50 border border-gray-100 hover:border-blue-200 transition-colors flex items-center gap-1.5 group" title="Superadmin">
                <ShieldCheck size={14} className="text-gray-400 group-hover:text-[#2563EB]" />
              </button>
              <button onClick={() => handleDemoFill("campus-admin")} className="px-3 py-2 rounded-lg bg-gray-50 hover:bg-teal-50 border border-gray-100 hover:border-teal-200 transition-colors flex items-center gap-1.5 group" title="Campus Admin">
                <Building2 size={14} className="text-gray-400 group-hover:text-teal-600" />
              </button>
              <button onClick={() => handleDemoFill("kaprodi")} className="px-3 py-2 rounded-lg bg-gray-50 hover:bg-purple-50 border border-gray-100 hover:border-purple-200 transition-colors flex items-center gap-1.5 group" title="Kaprodi">
                <GraduationCap size={14} className="text-gray-400 group-hover:text-purple-600" />
              </button>
            </div>
          </div>

        </div>

        <div className="text-center mt-8">
          <p className="text-[11px] text-blue-200/60 font-medium">
            &copy; 2026 InnoForge Hub. Dilindungi hak cipta.
          </p>
        </div>

      </div>
    </div>
  );
}
