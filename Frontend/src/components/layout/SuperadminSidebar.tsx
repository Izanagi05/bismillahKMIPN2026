import { useState, useEffect } from "react";
import { LayoutDashboard, Users, BookOpen, Building2, Settings, FileText, BarChart2, LogOut, Sparkles, Tag, Bot } from "lucide-react";
import { authService } from "../../services/authService";

interface SuperadminSidebarProps {
  activePage: "superadmin" | "superadmin-polytechnic" | "superadmin-campus-admin" | "superadmin-ai-cms" | "superadmin-categories" | string;
  onNavigate: (page: string) => void;
  sidebarCollapsed?: boolean;
}

export function SuperadminSidebar({ activePage, onNavigate, sidebarCollapsed = false }: SuperadminSidebarProps) {
  const sidebarItems = [
    { id: "superadmin", icon: <LayoutDashboard size={18} />, label: "National Analytics" },
    { id: "superadmin-polytechnic", icon: <Building2 size={18} />, label: "Master Politeknik" },
    { id: "superadmin-campus-admin", icon: <Users size={18} />, label: "Akun Campus Admin" },
    { id: "superadmin-categories", icon: <Tag size={18} />, label: "Kategori Proyek" },
    { id: "superadmin-ai-cms", icon: <Sparkles size={18} />, label: "AI CMS Copilot" },
    { id: "superadmin-ai-management", icon: <Bot size={18} />, label: "Manajemen AI" },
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
    if (!name) return "SA";
    return name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
  };

  return (
    <aside className={`${sidebarCollapsed ? "w-16" : "w-60"} bg-white border-r border-gray-100 flex flex-col transition-all duration-300 shrink-0`}>
      {/* Logo */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] flex items-center justify-center shrink-0">
            <span className="text-white text-xs font-bold">IF</span>
          </div>
          {!sidebarCollapsed && (
            <div className="overflow-hidden">
              <div className="text-gray-900 font-bold text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>InnoForge</div>
              <div className="text-gray-400 text-[10px]">Superadmin</div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-hide">
        {sidebarItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            title={sidebarCollapsed ? item.label : undefined}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all group ${
              activePage === item.id
                ? "bg-[#1E3A8A]/10 text-[#1E3A8A] font-medium"
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
            }`}
          >
            <div className="transition-colors">
              {item.icon}
            </div>
            {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Footer Profile */}
      <div className="p-3 border-t border-gray-100">
        <button
          onClick={async () => {
            await authService.logout();
            onNavigate("login");
          }}
          title={sidebarCollapsed ? "Logout" : undefined}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-all group mb-2"
        >
          <LogOut size={18} className="transition-colors" />
          {!sidebarCollapsed && <span>Logout</span>}
        </button>

        <div className="flex items-center gap-3 px-3 py-2.5 mt-1">
          <div className="w-8 h-8 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white text-xs font-semibold shrink-0">
            {getInitials(user?.nama)}
          </div>
          {!sidebarCollapsed && (
            <div className="flex-1 min-w-0">
              <div className="text-gray-800 text-xs font-medium truncate" title={user?.nama || "Pusat Kemendikbud"}>{user?.nama || "Pusat Kemendikbud"}</div>
              <div className="text-gray-400 text-[10px] truncate" title={user?.email || "superadmin@kemdikbud.go.id"}>{user?.email || "superadmin@kemdikbud.go.id"}</div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
