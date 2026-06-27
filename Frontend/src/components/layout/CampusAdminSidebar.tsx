import { useState, useEffect } from "react";
import { Building2, LayoutDashboard, Users, MessageSquare, Settings, LogOut } from "lucide-react";
import { authService } from "../../services/authService";

interface CampusAdminSidebarProps {
  activePage: "campus-admin" | "campus-admin-kaprodi" | "campus-admin-ai" | string;
  onNavigate: (page: string) => void;
}

export function CampusAdminSidebar({ activePage, onNavigate }: CampusAdminSidebarProps) {
  const sidebarItems = [
    { id: "campus-admin", icon: <LayoutDashboard size={18} />, label: "Dashboard Analitik" },
    { id: "campus-admin-kaprodi", icon: <Users size={18} />, label: "Manajemen Kaprodi" },
    { id: "campus-admin-ai", icon: <MessageSquare size={18} />, label: "AI Needs Inbox" },
    { id: "campus-admin-settings", icon: <Settings size={18} />, label: "Pengaturan Profil" },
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
    if (!name) return "CA";
    return name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
  };

  return (
    <aside className="w-60 bg-white border-r border-gray-100 flex flex-col shrink-0">
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] flex items-center justify-center">
            <Building2 size={16} className="text-white" />
          </div>
          <div>
            <div className="text-gray-900 text-sm font-bold truncate max-w-[140px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }} title={user?.politeknik_name || "Politeknik"}>
              {user?.politeknik_name || "Politeknik"}
            </div>
            <div className="text-gray-400 text-[10px]">Campus Admin</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {sidebarItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${activePage === item.id
                ? "bg-[#1E3A8A]/10 text-[#1E3A8A] font-medium"
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
              }`}
          >
            {item.icon}
            {item.label}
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
        <div className="flex items-center gap-3 px-3 py-2.5 mt-1">
          <div className="w-8 h-8 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white text-xs font-semibold">
            {getInitials(user?.nama)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-gray-800 text-xs font-medium truncate" title={user?.nama || "Admin Kampus"}>{user?.nama || "Admin Kampus"}</div>
            <div className="text-gray-400 text-[10px] truncate" title={user?.email || "admin@politeknik.ac.id"}>{user?.email || "admin@politeknik.ac.id"}</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
