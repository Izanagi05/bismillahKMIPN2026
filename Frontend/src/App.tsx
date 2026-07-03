import { useState, useEffect } from "react";
import Lenis from "lenis";
import { authService } from "./services/authService";
import { getRolePage } from "./types/user";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { NProgressConfig } from "./components/ui/NProgressConfig";
import NProgress from "nprogress";
import { Login } from "./pages/auth/Login";
import { LandingPage } from "./pages/user/LandingPage";
import { ProjectExplore } from "./pages/user/ProjectExplore";
import { ProjectDetail } from "./pages/user/ProjectDetail";
import { About } from "./pages/user/About";
import { VokaAI } from "./pages/user/VokaAI";
import { SuperadminDashboard } from "./pages/superadmin/SuperadminDashboard";
import { PolytechnicManagement } from "./pages/superadmin/PolytechnicManagement";
import { CategoryManagement } from "./pages/superadmin/CategoryManagement";
import { CategoryCreate } from "./pages/superadmin/CategoryCreate";
import { CategoryEdit } from "./pages/superadmin/CategoryEdit";
import { PolytechnicCreate } from "./pages/superadmin/PolytechnicCreate";
import { PolytechnicEdit } from "./pages/superadmin/PolytechnicEdit";
import { CampusAdminManagement } from "./pages/superadmin/CampusAdminManagement";
import { CampusAdminCreate } from "./pages/superadmin/CampusAdminCreate";
import { CampusAdminEdit } from "./pages/superadmin/CampusAdminEdit";
import { AICMSCopilot } from "./pages/superadmin/AICMSCopilot";
import { AIManagement } from "./pages/superadmin/AIManagement";
import { CampusAdminDashboard } from "./pages/campus-admin/CampusAdminDashboard";
import { KaprodiManagement } from "./pages/campus-admin/KaprodiManagement";
import { KaprodiCreate } from "./pages/campus-admin/KaprodiCreate";
import { KaprodiEdit } from "./pages/campus-admin/KaprodiEdit";
import { AIInbox } from "./pages/campus-admin/AIInbox";
import { CampusAdminSettings } from "./pages/campus-admin/CampusAdminSettings";
import { KaprodiDashboard } from "./pages/kaprodi/KaprodiDashboard";
import { ProjectManagement } from "./pages/kaprodi/ProjectManagement";
import { ProjectForm } from "./pages/kaprodi/ProjectForm";
import { ProjectFormEdit } from "./pages/kaprodi/ProjectFormEdit";
import { InterestForm } from "./pages/kaprodi/InterestForm";
import { KaprodiSettings } from "./pages/kaprodi/KaprodiSettings";
import { AuthProvider } from "./contexts/AuthContext";


type Page =
  | "landing"
  | "explore"
  | "project-detail"
  | "about"
  | "login"
  | "superadmin"
  | "superadmin-polytechnic"
  | "superadmin-polytechnic-create"
  | "superadmin-polytechnic-edit"
  | "superadmin-campus-admin"
  | "superadmin-campus-admin-create"
  | "superadmin-campus-admin-edit"
  | "superadmin-ai-cms"
  | "superadmin-categories"
  | "superadmin-category-create"
  | "superadmin-category-edit"
  | "superadmin-ai-management"
  | "campus-admin"
  | "campus-admin-kaprodi"
  | "campus-admin-kaprodi-create"
  | "campus-admin-kaprodi-edit"
  | "campus-admin-ai"
  | "campus-admin-settings"
  | "kaprodi"
  | "kaprodi-projects"
  | "kaprodi-project-form"
  | "kaprodi-project-edit"
  | "kaprodi-interest"
  | "kaprodi-settings";

const DASHBOARD_PAGES: Page[] = [
  "superadmin", "superadmin-polytechnic", "superadmin-polytechnic-create", "superadmin-polytechnic-edit",
  "superadmin-campus-admin", "superadmin-campus-admin-create", "superadmin-campus-admin-edit", "superadmin-ai-cms",
  "superadmin-categories", "superadmin-category-create", "superadmin-category-edit", "superadmin-ai-management",
  "campus-admin", "campus-admin-kaprodi", "campus-admin-kaprodi-create", "campus-admin-kaprodi-edit", "campus-admin-ai", "campus-admin-settings",
  "kaprodi", "kaprodi-projects", "kaprodi-project-form", "kaprodi-project-edit", "kaprodi-interest", "kaprodi-settings",
];

const ALL_PAGES = [
  "explore", "project-detail", "about", "login",
  "superadmin", "superadmin-polytechnic", "superadmin-polytechnic-create", "superadmin-polytechnic-edit",
  "superadmin-campus-admin", "superadmin-campus-admin-create", "superadmin-campus-admin-edit", "superadmin-ai-cms",
  "superadmin-categories", "superadmin-category-create", "superadmin-category-edit", "superadmin-ai-management",
  "campus-admin", "campus-admin-kaprodi", "campus-admin-kaprodi-create", "campus-admin-kaprodi-edit", "campus-admin-ai", "campus-admin-settings",
  "kaprodi", "kaprodi-projects", "kaprodi-project-form", "kaprodi-project-edit", "kaprodi-interest", "kaprodi-settings",
];

export default function App() {
  // const [currentPage, setCurrentPage] = useState<Page>("landing");
  const getInitialPage = (): Page => {
  const path = window.location.pathname.replace(/^\//, "");

  if (!path) return "landing";

  if (ALL_PAGES.includes(path)) {
    return path as Page;
  }

  return "landing";
};

const [currentPage, setCurrentPage] =
  useState<Page>(getInitialPage);
  const [pageData, setPageData] = useState<any>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(() => authService.isAuthenticated());
  const [exploreQuery, setExploreQuery] = useState("");
  const [exploreCategory, setExploreCategory] = useState("");
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem("innoforge-theme");
    return stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const toggleDark = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("innoforge-theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("innoforge-theme", "light");
      }
      return next;
    });
  };

  // Apply persisted theme on mount
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      prevent: (node: Element) => 
        node.classList?.contains('overflow-y-auto') || 
        node.classList?.contains('overflow-auto') || 
        node.hasAttribute('data-lenis-prevent')
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

useEffect(() => {
  const parsePath = () => {
    const path = window.location.pathname.replace(/^\//, "");

    if (path === "") {
      setCurrentPage("landing");
    } else if (ALL_PAGES.includes(path)) {
      if (
        DASHBOARD_PAGES.includes(path as Page) &&
        !isAuthenticated
      ) {
        setCurrentPage("login");
      } else {
        setCurrentPage(path as Page);
      }
    }
  };

  window.addEventListener("popstate", parsePath);

  return () => window.removeEventListener("popstate", parsePath);
}, [isAuthenticated]);

  const navigate = (page: string, data?: any) => {
    console.log("Navigating to:", page);
    let p = page as Page;

    if (DASHBOARD_PAGES.includes(p) && !isAuthenticated) {
      p = "login";
    }

    setCurrentPage(p);
    setPageData(data || null);

    if (p === "explore" && data) {
      setExploreQuery(data.query || "");
      setExploreCategory(data.category || "");
    } else if (p === "explore" && !data) {
      setExploreQuery("");
      setExploreCategory("");
    }
    let path = p === "landing" ? "/" : `/${p}`;

    if (p === "kaprodi-project-edit" && data?.project_id) {
      path += `?id=${data.project_id}`;
    }
    if (p === "campus-admin-kaprodi-edit" && data?.user_id) {
      path += `?id=${data.user_id}`;
    }
    
    if (p === "project-detail" && data) {
      const id = data.project_id || data.id;
      if (id) {
        path += `?id=${id}`;
      }
    }

    if (window.location.pathname + window.location.search !== path) {
      window.history.pushState(null, "", path);
    }

    NProgress.start();
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      NProgress.done();
    }, 150);
  };

  const isDashboard = DASHBOARD_PAGES.includes(currentPage);
  const showPublicNav = !isDashboard && currentPage !== "login";


  return (
    <div
      className="min-h-screen"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Global NProgress configuration (runs once) */}
      <NProgressConfig />

      {/* Navbar for public pages */}
      {showPublicNav && (
        <Navbar currentPage={currentPage} onNavigate={navigate} isDark={isDark} onToggleDark={toggleDark} />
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
        <About onNavigate={navigate} />
      )}

      {/* ── Auth ── */}
      {currentPage === "login" && (
        <Login onNavigate={navigate} onLoginSuccess={() => setIsAuthenticated(true)} />
      )}
  <AuthProvider>

      {/* ── Superadmin ── */}
      {currentPage === "superadmin" && (
        <SuperadminDashboard onNavigate={navigate} />
      )}

      {currentPage === "superadmin-polytechnic" && (
        <PolytechnicManagement onNavigate={navigate} />
      )}

      {currentPage === "superadmin-polytechnic-create" && (
        <PolytechnicCreate onNavigate={navigate} />
      )}

      {currentPage === "superadmin-polytechnic-edit" && (
        <PolytechnicEdit onNavigate={navigate} poly={pageData?.poly} />
      )}

      {currentPage === "superadmin-campus-admin" && (
        <CampusAdminManagement onNavigate={navigate} />
      )}

      {currentPage === "superadmin-campus-admin-create" && (
        <CampusAdminCreate onNavigate={navigate} />
      )}

      {currentPage === "superadmin-campus-admin-edit" && (
        <CampusAdminEdit onNavigate={navigate} admin={pageData?.admin} />
      )}

      {currentPage === "superadmin-categories" && (
        <CategoryManagement onNavigate={navigate} />
      )}

      {currentPage === "superadmin-category-create" && (
        <CategoryCreate onNavigate={navigate} />
      )}

      {currentPage === "superadmin-category-edit" && (
        <CategoryEdit onNavigate={navigate} category={pageData?.category} />
      )}

      {currentPage === "superadmin-ai-cms" && (
        <AICMSCopilot onNavigate={navigate} />
      )}

      {currentPage === "superadmin-ai-management" && (
        <AIManagement onNavigate={navigate} />
      )}

      {/* ── Campus Admin ── */}
      {currentPage === "campus-admin" && (
        <CampusAdminDashboard onNavigate={navigate} />
      )}

      {currentPage === "campus-admin-kaprodi" && (
        <KaprodiManagement onNavigate={navigate} />
      )}

      {currentPage === "campus-admin-kaprodi-create" && (
        <KaprodiCreate onNavigate={navigate} />
      )}

      {currentPage === "campus-admin-kaprodi-edit" && (
        <KaprodiEdit
          onNavigate={navigate}
          kaprodiId={pageData?.user_id}
        />
      )}

      {currentPage === "campus-admin-ai" && (
        <AIInbox onNavigate={navigate} />
      )}

      {currentPage === "campus-admin-settings" && (
        <CampusAdminSettings onNavigate={navigate} />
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
        />
      )}

      {currentPage === "kaprodi-project-edit" && (
        <ProjectFormEdit
          onNavigate={navigate}
          projectId={pageData?.project_id}
          />
      )}

      {currentPage === "kaprodi-interest" && (
        <InterestForm onNavigate={navigate} />
      )}

      {currentPage === "kaprodi-settings" && (
        <KaprodiSettings onNavigate={navigate} />
      )}

      </AuthProvider>
      {/* VokaAI Floating Chat — only on public pages */}
      {showPublicNav && (
        <VokaAI onNavigate={navigate}  showActionButtons={true}/>
      )}

      {/* Footer — only on public pages */}
      {showPublicNav && (
        <Footer onNavigate={navigate} />
      )}
    </div>
  );
}
 
