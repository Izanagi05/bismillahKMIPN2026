import { LayoutDashboard, BookOpen, MessageSquare, GraduationCap, Globe, Settings } from "lucide-react";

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

  return (
    <aside className="w-60 bg-white border-r border-gray-100 flex flex-col shrink-0">
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#0d9488] flex items-center justify-center text-white font-bold text-sm">
            HW
          </div>
          <div>
            <div className="text-gray-900 text-sm font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Prof. Dr. Hendra W.
            </div>
            <div className="text-gray-400 text-[10px]">Kaprodi Teknik Elektronika</div>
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
          onClick={() => onNavigate("landing")}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-all"
        >
          <Globe size={18} />
          Lihat Publik
        </button>
      </div>
    </aside>
  );
}
