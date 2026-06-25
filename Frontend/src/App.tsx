import { useState, useEffect } from "react";
import { Navbar } from "./components/layout/Navbar";
import { LandingPage } from "./pages/user/LandingPage";
import { ProjectExplore } from "./pages/user/ProjectExplore";
import { ProjectDetail } from "./pages/user/ProjectDetail";
import { VokaAI } from "./pages/user/VokaAI";
import { SuperadminDashboard } from "./pages/superadmin/SuperadminDashboard";
import { PolytechnicManagement } from "./pages/superadmin/PolytechnicManagement";
import { PolytechnicForm } from "./pages/superadmin/PolytechnicForm";
import { CampusAdminManagement } from "./pages/superadmin/CampusAdminManagement";
import { CampusAdminForm } from "./pages/superadmin/CampusAdminForm";
import { AICMSCopilot } from "./pages/superadmin/AICMSCopilot";
import { CampusAdminDashboard } from "./pages/campus-admin/CampusAdminDashboard";
import { KaprodiManagement } from "./pages/campus-admin/KaprodiManagement";
import { KaprodiForm } from "./pages/campus-admin/KaprodiForm";
import { AIInbox } from "./pages/campus-admin/AIInbox";
import { KaprodiDashboard } from "./pages/kaprodi/KaprodiDashboard";
import { ProjectManagement } from "./pages/kaprodi/ProjectManagement";
import { ProjectForm } from "./pages/kaprodi/ProjectForm";
import { InterestForm } from "./pages/kaprodi/InterestForm";


type Page =
  | "landing"
  | "explore"
  | "project-detail"
  | "about"
  | "superadmin"
  | "superadmin-polytechnic"
  | "superadmin-polytechnic-form"
  | "superadmin-campus-admin"
  | "superadmin-campus-admin-form"
  | "superadmin-ai-cms"
  | "campus-admin"
  | "campus-admin-kaprodi"
  | "campus-admin-kaprodi-form"
  | "campus-admin-ai"
  | "kaprodi"
  | "kaprodi-projects"
  | "kaprodi-project-form"
  | "kaprodi-interest";

const DASHBOARD_PAGES: Page[] = [
  "superadmin", "superadmin-polytechnic", "superadmin-polytechnic-form",
  "superadmin-campus-admin", "superadmin-campus-admin-form", "superadmin-ai-cms",
  "campus-admin", "campus-admin-kaprodi", "campus-admin-kaprodi-form", "campus-admin-ai",
  "kaprodi", "kaprodi-projects", "kaprodi-project-form", "kaprodi-interest",
];

const ALL_PAGES = [
  "explore", "project-detail", "about",
  "superadmin", "superadmin-polytechnic", "superadmin-polytechnic-form",
  "superadmin-campus-admin", "superadmin-campus-admin-form", "superadmin-ai-cms",
  "campus-admin", "campus-admin-kaprodi", "campus-admin-kaprodi-form", "campus-admin-ai",
  "kaprodi", "kaprodi-projects", "kaprodi-project-form", "kaprodi-interest",
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("landing");
  const [pageData, setPageData] = useState<any>(null);
  const [exploreQuery, setExploreQuery] = useState("");
  const [exploreCategory, setExploreCategory] = useState("");

  useEffect(() => {
    const parsePath = () => {
      const path = window.location.pathname.replace(/^\//, "");
      if (path === "") {
        setCurrentPage("landing");
      } else if (ALL_PAGES.includes(path)) {
        setCurrentPage(path as Page);
      }
    };

    parsePath();
    window.addEventListener("popstate", parsePath);
    return () => window.removeEventListener("popstate", parsePath);
  }, []);

  const navigate = (page: string, data?: any) => {
    const p = page as Page;
    setCurrentPage(p);
    setPageData(data || null);

    if (p === "explore" && data) {
      setExploreQuery(data.query || "");
      setExploreCategory(data.category || "");
    } else if (p === "explore" && !data) {
      setExploreQuery("");
      setExploreCategory("");
    }

    const path = p === "landing" ? "/" : `/${p}`;
    if (window.location.pathname !== path) {
      window.history.pushState(null, "", path);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isDashboard = DASHBOARD_PAGES.includes(currentPage);
  const showPublicNav = !isDashboard;


  return (
    <div
      className="min-h-screen"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Navbar for public pages */}
      {showPublicNav && (
        <Navbar currentPage={currentPage} onNavigate={navigate} />
      )}

      {/* Page Content */}
      {currentPage === "landing" && (
        <LandingPage onNavigate={navigate} />
      )}

      {currentPage === "explore" && (
        <ProjectExplore
          onNavigate={navigate}
          initialQuery={exploreQuery}
          initialCategory={exploreCategory}
        />
      )}

      {currentPage === "project-detail" && (
        <ProjectDetail onNavigate={navigate} project={pageData} />
      )}

      {currentPage === "about" && (
        <div className="pt-20 min-h-screen bg-white flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">🏛️</div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Tentang InnoForge
            </h1>
            <p className="text-gray-500 max-w-lg">
              Halaman ini sedang dalam pengembangan. Kembali ke{" "}
              <button
                onClick={() => navigate("landing")}
                className="text-[#2563EB] underline"
              >
                Beranda
              </button>
            </p>
          </div>
        </div>
      )}

      {/* ── Superadmin ── */}
      {currentPage === "superadmin" && (
        <SuperadminDashboard onNavigate={navigate} />
      )}

      {currentPage === "superadmin-polytechnic" && (
        <PolytechnicManagement onNavigate={navigate} />
      )}

      {currentPage === "superadmin-polytechnic-form" && (
        <PolytechnicForm
          onNavigate={navigate}
          mode={pageData?.mode || "create"}
          poly={pageData?.poly}
        />
      )}

      {currentPage === "superadmin-campus-admin" && (
        <CampusAdminManagement onNavigate={navigate} />
      )}

      {currentPage === "superadmin-campus-admin-form" && (
        <CampusAdminForm
          onNavigate={navigate}
          mode={pageData?.mode || "create"}
          admin={pageData?.admin}
        />
      )}

      {currentPage === "superadmin-ai-cms" && (
        <AICMSCopilot onNavigate={navigate} />
      )}

      {/* ── Campus Admin ── */}
      {currentPage === "campus-admin" && (
        <CampusAdminDashboard onNavigate={navigate} />
      )}

      {currentPage === "campus-admin-kaprodi" && (
        <KaprodiManagement onNavigate={navigate} />
      )}

      {currentPage === "campus-admin-kaprodi-form" && (
        <KaprodiForm
          onNavigate={navigate}
          mode={pageData?.mode || "create"}
          kaprodi={pageData?.kaprodi}
        />
      )}

      {currentPage === "campus-admin-ai" && (
        <AIInbox onNavigate={navigate} />
      )}

      {/* ── Kaprodi ── */}
      {currentPage === "kaprodi" && (
        <KaprodiDashboard onNavigate={navigate} />
      )}

      {currentPage === "kaprodi-projects" && (
        <ProjectManagement onNavigate={navigate} />
      )}

      {currentPage === "kaprodi-project-form" && (
        <ProjectForm
          onNavigate={navigate}
          mode={pageData?.mode || "create"}
          project={pageData?.project}
        />
      )}

      {currentPage === "kaprodi-interest" && (
        <InterestForm onNavigate={navigate} />
      )}

      {/* VokaAI Floating Chat — only on public pages */}
      {showPublicNav && (
        <VokaAI onNavigate={navigate} />
      )}
    </div>
  );
}
