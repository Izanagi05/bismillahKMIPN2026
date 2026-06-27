import { useState, useEffect } from "react";
import { LayoutDashboard, BookOpen, MessageSquare, LogOut, Settings, Building2 } from "lucide-react";
import { authService } from "../../services/authService";

interface KaprodiSidebarProps {
  activePage: "kaprodi" | "kaprodi-projects" | "kaprodi-interest" | string;
  onNavigate: (page: string) => void;
  badgeCount?: number;
}

export function KaprodiSidebar({ activePage, onNavigate, badgeCount = 0 }: KaprodiSidebarProps) {
  const sidebarItems = [
    { id: "kaprodi", icon: <LayoutDashboard size={18} />, label: "Dashboard" },
    { id: "kaprodi-projects", icon: <BookOpen size={18} />, label: "Manajemen Proyek" },
    { id: "kaprodi-interest", icon: <MessageSquare size={18} />, label: "Formulir Minat", showBadge: true },
    { id: "kaprodi-settings", icon: <Settings size={18} />, label: "Pengaturan Profil" },
  ];

  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const authUser = localStorage.getItem('auth_user');
    if (authUser) {
      try {
        setUser(JSON.parse(authUser));
      } catch (e) {
        console.error("Gagal parse auth_user", e);
      }
    }
  }, []);

  const getInitials = (name: string) => {
    if (!name) return "KP";
    return name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
  };

  return (
    <aside className="w-60 bg-white border-r border-gray-100 flex flex-col shrink-0">
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#0d9488] flex items-center justify-center text-white font-bold text-sm">
            {getInitials(user?.nama)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-gray-900 text-sm font-bold truncate max-w-[140px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }} title={user?.nama || "Kaprodi"}>
              {user?.nama || "Kaprodi"}
            </div>
            <div className="text-gray-400 text-[10px] truncate max-w-[140px]" title={`${user?.prodi_name || "Program Studi"} • ${user?.politeknik_name || "Politeknik"}`}>
              {user?.prodi_name || "Program Studi"} • {user?.politeknik_name || "Politeknik"}
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {sidebarItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
              activePage === item.id
                ? "bg-[#1E3A8A]/10 text-[#1E3A8A] font-medium"
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.showBadge && badgeCount > 0 && (
              <span className="ml-auto px-1.5 py-0.5 rounded-full bg-blue-500 text-white text-[10px] font-bold">
                {badgeCount}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="p-3 border-t border-gray-100">
        <button
          onClick={async () => {
            await authService.logout();
            onNavigate("login");
          }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-all"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
