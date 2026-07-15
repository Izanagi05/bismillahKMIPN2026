import { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  Send,
  X,
  Minimize2,
  Maximize2,
  ChevronRight,
} from "lucide-react";
import apiClient from "../../services/api/client";
import needRequestService from "../../services/needRequestService";

interface Project {
  id: number;
  title: string;
  campus: string;
  trl: number;
  match: number;
  category: string;
}

interface Message {
  id: number;
  role: "user" | "ai";
  content: string;
  projects?: Project[];
  searchQuery?: string;
  isTyping?: boolean;
  action?: "ticket" | null;
}

interface RequestFormState {
  nama_pengirim: string;
  email_pengirim: string;
  nomor_telepon_pengirim: string;
  instansi: string;
  deskripsi_masalah: string;
  ekspektasi_solusi: string;
  timeline: string;
}

type ActionPanel = "none" | "suggestions" | "request";

interface PersistedVokaAIState {
  savedAt: number;
  messages: Message[];
  requestForm: RequestFormState;
  hasClickedSuggestions: boolean;
  hasClickedRequest: boolean;
  activePanel: ActionPanel;
  conversationSummary: string;
}

interface VokaAIProps {
  onNavigate: (page: string, data?: any) => void;
  showActionButtons?: boolean;
}

const STORAGE_KEY = "voka_ai_state_v1";
const STORAGE_TTL_MS = 24 * 60 * 60 * 1000;

const INITIAL_MESSAGES: Message[] = [
  {
    id: 0,
    role: "ai",
    content:
      "Halo! Saya VokaAI 👋 Saya bisa membantu Anda menemukan inovasi mahasiswa vokasi yang sesuai kebutuhan Anda. Ceritakan apa yang Anda butuhkan dalam bahasa sehari-hari!",
  },
];

const INITIAL_REQUEST_FORM: RequestFormState = {
  nama_pengirim: "",
  email_pengirim: "",
  nomor_telepon_pengirim: "",
  instansi: "",
  deskripsi_masalah: "",
  ekspektasi_solusi: "",
  timeline: "",
};

const QUICK_PROMPTS = [
  "Saya butuh mesin pertanian otomatis",
  "Aplikasi untuk manajemen UMKM",
  "Sistem monitoring lingkungan",
];

const TOOLTIP_MESSAGES = [
  { emoji: "🔍", text: "Proyek yang kamu cari gak ada? Chat aku aja!" },
  { emoji: "🚀", text: "Temukan inovasi mahasiswa terbaik, gratis!" },
  { emoji: "🏫", text: "Aku bisa hubungin kamu ke kampus yang relevan" },
  { emoji: "💡", text: "Punya kebutuhan bisnis? Aku punya solusinya!" },
  { emoji: "✨", text: "3.800+ inovasi vokasi siap dieksplor bareng!" },
];

function isExpired(savedAt: number) {
  return Date.now() - savedAt > STORAGE_TTL_MS;
}

function loadPersistedState() {
  if (typeof window === "undefined") return null;

  try {
    const raw = localStorage.getItem(getStorageKey());
    if (!raw) return null;

    const parsed = JSON.parse(raw) as PersistedVokaAIState;
    if (!parsed?.savedAt || isExpired(parsed.savedAt)) {
      localStorage.removeItem(getStorageKey());
      return null;
    }

    return parsed;
  } catch {
    localStorage.removeItem(getStorageKey());
    return null;
  }
}

function savePersistedState(state: PersistedVokaAIState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getChatContextFromUrl() {
  if (typeof window === "undefined") {
    return {
      page: "explore" as "explore" | "detail",
      project_id: null as number | null,
    };
  }

  const path = window.location.pathname.toLowerCase();
  const params = new URLSearchParams(window.location.search);

  const isDetailPage = path.includes("project-detail");
  const rawId = params.get("id");
  const projectId = isDetailPage && rawId ? Number(rawId) || null : null;

  return {
    page: isDetailPage ? ("detail" as const) : ("explore" as const),
    project_id: projectId,
  };
}

function getStorageKey() {
  const ctx = getChatContextFromUrl();
  if (ctx.page === "detail" && ctx.project_id) {
    return `voka_ai_state_detail_${ctx.project_id}`;
  }
  return "voka_ai_state_explore";
}

export function VokaAI({ onNavigate, showActionButtons = false }: VokaAIProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [conversationSummary, setConversationSummary] = useState("");

  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasNotif, setHasNotif] = useState(true);

  const [actionPanel, setActionPanel] = useState<ActionPanel>("none");
  const [hasClickedSuggestions, setHasClickedSuggestions] = useState(false);
  const [hasClickedRequest, setHasClickedRequest] = useState(false);

  const [requestForm, setRequestForm] =
    useState<RequestFormState>(INITIAL_REQUEST_FORM);

  const [tooltipIndex, setTooltipIndex] = useState(0);
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const [tooltipFade, setTooltipFade] = useState(true);

  const [isHydrated, setIsHydrated] = useState(false);
  const [isSubmittingRequest, setIsSubmittingRequest] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const persisted = loadPersistedState();
    if (persisted) {
      setMessages(
        persisted.messages?.length ? persisted.messages : INITIAL_MESSAGES,
      );
      setRequestForm(persisted.requestForm ?? INITIAL_REQUEST_FORM);
      setHasClickedSuggestions(Boolean(persisted.hasClickedSuggestions));
      setHasClickedRequest(Boolean(persisted.hasClickedRequest));
      setActionPanel(persisted.activePanel ?? "none");
      setConversationSummary(persisted.conversationSummary ?? "");
    }

    setIsHydrated(true);
  }, []);

  async function getAIResponse(query: string) {
    const ctx = getChatContextFromUrl();

    const payload: any = {
      message: query,
      page: ctx.page,
      conversation_summary: conversationSummary || null,
    };

    if (ctx.page === "detail" && ctx.project_id) {
      payload.project_id = ctx.project_id;
    }

    const response: any = await apiClient.post("/chat", payload);
    return response?.data ?? response;
  }

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setHasNotif(false);
      setTooltipVisible(false);

      const raw = localStorage.getItem("VOKA_AI_TRIGGER");
      if (raw) {
        try {
          const trigger = JSON.parse(raw);
          if (trigger?.query) {
            setInput(trigger.query);
          }
        } catch {
        }
        localStorage.removeItem("VOKA_AI_TRIGGER");
      }

      const persisted = loadPersistedState();
      if (persisted) {
        setMessages(
          persisted.messages?.length ? persisted.messages : INITIAL_MESSAGES,
        );
        setRequestForm(persisted.requestForm ?? INITIAL_REQUEST_FORM);
        setHasClickedSuggestions(Boolean(persisted.hasClickedSuggestions));
        setHasClickedRequest(Boolean(persisted.hasClickedRequest));
        setActionPanel(persisted.activePanel ?? "none");
        setConversationSummary(persisted.conversationSummary ?? "");
      }
    };

    window.addEventListener("VOKA_AI_OPEN", handleOpen);

    return () => {
      window.removeEventListener("VOKA_AI_OPEN", handleOpen);
    };
  }, []);

  useEffect(() => {
    if (actionPanel !== "request") {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, actionPanel]);

  useEffect(() => {
    if (!isHydrated) return;

    const cleanMessages = messages.filter((m) => !m.isTyping);

    savePersistedState({
      savedAt: Date.now(),
      messages: cleanMessages,
      requestForm,
      hasClickedSuggestions,
      hasClickedRequest,
      activePanel: actionPanel,
      conversationSummary,
    });
  }, [
    messages,
    requestForm,
    hasClickedSuggestions,
    hasClickedRequest,
    actionPanel,
    conversationSummary,
    isHydrated,
  ]);

  useEffect(() => {
    if (isOpen) return;

    const showTimer = setTimeout(() => setTooltipVisible(true), 2000);
    return () => clearTimeout(showTimer);
  }, [isOpen]);

  useEffect(() => {
    if (!tooltipVisible || isOpen) return;

    const cycleTimer = setInterval(() => {
      setTooltipFade(false);
      setTimeout(() => {
        setTooltipIndex((i) => (i + 1) % TOOLTIP_MESSAGES.length);
        setTooltipFade(true);
      }, 300);
    }, 4000);

    return () => clearInterval(cycleTimer);
  }, [tooltipVisible, isOpen]);

  const openChat = () => {
    setIsOpen(true);
    setHasNotif(false);
    setTooltipVisible(false);
  };

  const closeChat = () => {
    setIsOpen(false);
    setIsMinimized(false);
  };

  const sendMessage = async () => {
    if (!input.trim() || isTyping) return;

    const currentText = input.trim();

    const userMsg: Message = {
      id: Date.now(),
      role: "user",
      content: currentText,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    setHasNotif(false);

    const typingMsg: Message = {
      id: Date.now() + 1,
      role: "ai",
      content: "",
      isTyping: true,
    };

    setMessages((prev) => [...prev, typingMsg]);

    try {
      const data = await getAIResponse(currentText);

      const answerText =
        data?.answer || "Maaf, saya belum bisa menjawab saat ini.";
      const newSummary = data?.conversation_summary ?? conversationSummary;

      setMessages((prev) => [
        ...prev.filter((m) => !m.isTyping),
        {
          id: Date.now(),
          role: "ai",
          content: answerText,
          projects: (data?.projects || [])
            .sort((a: any, b: any) => (b.match || 0) - (a.match || 0))
            .slice(0, 3),
          searchQuery: currentText,
        },
      ]);

      setConversationSummary(newSummary);
    } catch (error) {
      console.error("VokaAI chat error:", error);

      setMessages((prev) => [
        ...prev.filter((m) => !m.isTyping),
        {
          id: Date.now(),
          role: "ai",
          content:
            "Maaf, layanan AI sedang bermasalah. Silakan coba lagi sebentar.",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const openSuggestions = () => {
    setActionPanel("suggestions");
    setHasClickedSuggestions(true);
  };

  const openRequestForm = () => {
    setActionPanel("request");
    setHasClickedRequest(true);
  };

  const submitRequest = async () => {
    try {
      setIsSubmittingRequest(true);

      const payload = {
        nama_pengirim: requestForm.nama_pengirim,
        email_pengirim: requestForm.email_pengirim,
        nomor_telepon_pengirim: requestForm.nomor_telepon_pengirim,
        instansi: requestForm.instansi,
        deskripsi_masalah: requestForm.deskripsi_masalah,
        ekspektasi_solusi: requestForm.ekspektasi_solusi,
        timeline: requestForm.timeline,
      };

      const result = await needRequestService.create(payload);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          role: "ai",
          content:
            "Permintaan Anda berhasil dikirim. Tim kami akan menindaklanjuti secepatnya.",
        },
      ]);

      setRequestForm(INITIAL_REQUEST_FORM);
      setActionPanel("none");

      return result;
    } catch (error) {
      console.error("submitRequest error:", error);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          role: "ai",
          content:
            "Maaf, permintaan belum berhasil dikirim. Silakan cek kembali koneksi atau konfigurasi API.",
        },
      ]);

      throw error;
    } finally {
      setIsSubmittingRequest(false);
    }
  };

  const shouldShowActionButtons =
    showActionButtons &&
    !hasClickedSuggestions &&
    !hasClickedRequest &&
    actionPanel === "none";

  const showSuggestionPanel =
    actionPanel === "suggestions" ||
    (hasClickedSuggestions && showActionButtons);

  return (
    <>
      {!isOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-end gap-3">
          {tooltipVisible && (
            <div
              className="relative mb-1"
              style={{
                opacity: tooltipFade ? 1 : 0,
                transform: tooltipFade
                  ? "translateY(0) scale(1)"
                  : "translateY(4px) scale(0.97)",
                transition: "opacity 0.3s ease, transform 0.3s ease",
              }}
            >
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 px-4 py-3 max-w-[220px] sm:max-w-[250px] relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setTooltipVisible(false);
                  }}
                  className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                >
                  <X size={10} className="text-gray-500" />
                </button>

                <div className="w-6 h-0.5 rounded-full bg-gradient-to-r from-[#14B8A6] to-[#2563EB] mb-2" />

                <p
                  className="text-[12px] font-medium text-gray-700 leading-snug"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  <span className="mr-1">
                    {TOOLTIP_MESSAGES[tooltipIndex].emoji}
                  </span>
                  {TOOLTIP_MESSAGES[tooltipIndex].text}
                </p>

                <button
                  onClick={openChat}
                  className="mt-2.5 w-full py-1.5 rounded-xl bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white text-[11px] font-semibold flex items-center justify-center gap-1 hover:opacity-90 transition-opacity"
                >
                  Chat sekarang <ChevronRight size={11} />
                </button>

                <div className="mt-2 w-full h-0.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#14B8A6] to-[#2563EB] rounded-full"
                    style={{
                      animation: "ai-tooltip-progress 4s linear infinite",
                    }}
                  />
                </div>

                <div className="absolute right-[-7px] bottom-5 w-3 h-3 bg-white border-r border-t border-gray-100 rotate-45" />
              </div>
            </div>
          )}

          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-[#14B8A6]/30 animate-ping" />
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#14B8A6]/20 to-[#2563EB]/20 animate-pulse" />

            <button
              onClick={openChat}
              className="relative w-14 h-14 rounded-full bg-gradient-to-r from-[#14B8A6] to-[#0d9488] text-white shadow-xl shadow-teal-500/40 hover:shadow-2xl hover:shadow-teal-500/50 hover:scale-110 transition-all duration-200 flex items-center justify-center"
            >
              <Sparkles size={22} />
              {hasNotif && (
                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 border-2 border-white flex items-center justify-center">
                  <span className="text-white text-[8px] font-bold">1</span>
                </div>
              )}
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes ai-tooltip-progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>

      {isOpen && (
        <div
          className={`fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 z-50 bg-white rounded-3xl shadow-2xl shadow-blue-900/20 border border-gray-100 flex flex-col transition-all duration-300 overflow-hidden ${
            isMinimized
              ? "w-[calc(100vw-2rem)] sm:w-72 h-16"
              : "w-[calc(100vw-2rem)] sm:w-96 h-[78vh] max-h-[560px]"
          }`}
        >
          <div className="flex items-center gap-3 px-4 py-3.5 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] rounded-t-3xl">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <Sparkles size={18} className="text-white" />
            </div>

            <div className="flex-1 min-w-0">
              <div
                className="text-white text-sm font-semibold truncate"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                VokaAI
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-blue-200 text-xs">
                  Online • Siap membantu
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1.5 text-white/60 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              >
                {isMinimized ? (
                  <Maximize2 size={14} />
                ) : (
                  <Minimize2 size={14} />
                )}
              </button>

              <button
                onClick={closeChat}
                className="p-1.5 text-white/60 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    } gap-2`}
                  >
                    {msg.role === "ai" && (
                      <div className="w-7 h-7 rounded-full bg-gradient-to-r from-[#14B8A6] to-[#0d9488] flex items-center justify-center shrink-0 mt-1">
                        <Sparkles size={12} className="text-white" />
                      </div>
                    )}

                    <div className="max-w-[84%] sm:max-w-[80%]">
                      {msg.isTyping ? (
                        <div className="flex items-center gap-1.5 px-4 py-3 bg-gray-100 rounded-2xl rounded-tl-sm">
                          {[0, 1, 2].map((i) => (
                            <div
                              key={i}
                              className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
                              style={{ animationDelay: `${i * 0.15}s` }}
                            />
                          ))}
                        </div>
                      ) : (
                        <div>
                          <div
                            className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                              msg.role === "user"
                                ? "bg-[#1E3A8A] text-white rounded-tr-sm"
                                : "bg-gray-100 text-gray-700 rounded-tl-sm"
                            }`}
                          >
                            {msg.content}
                          </div>

                          {msg.projects && msg.projects.length > 0 && (
                            <div className="mt-2 space-y-2">
                              {msg.projects?.slice(0, 3).map((proj) => (
                                <div
                                  key={proj.id}
                                  onClick={() =>
                                    onNavigate("project-detail", proj)
                                  }
                                  className="p-3 rounded-xl bg-white border border-gray-200 hover:border-[#14B8A6] hover:shadow-sm transition-all cursor-pointer group"
                                >
                                  <div className="flex items-start justify-between gap-2">
                                    <div className="flex-1 min-w-0">
                                      <div className="text-xs font-semibold text-gray-800 group-hover:text-[#1E3A8A] truncate">
                                        {proj.title}
                                      </div>
                                      <div className="text-xs text-gray-400 mt-0.5 truncate">
                                        {proj.campus}
                                      </div>
                                      <div className="flex flex-wrap items-center gap-2 mt-1.5">
                                        <span className="px-1.5 py-0.5 rounded-full bg-[#14B8A6]/10 text-[#14B8A6] text-[10px] font-semibold">
                                          TRL {proj.trl}
                                        </span>
                                        <span className="text-[10px] text-gray-400">
                                          {proj.category}
                                        </span>
                                      </div>
                                    </div>

                                    <div className="text-right shrink-0">
                                      <div className="text-sm font-bold text-[#14B8A6]">
                                        {proj.match}%
                                      </div>
                                      <div className="text-[10px] text-gray-400">
                                        cocok
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ))}

                              <button
                                onClick={() =>
                                  onNavigate("explore", {
                                    query: msg.searchQuery,
                                  })
                                }
                                className="w-full py-2 text-xs text-[#2563EB] font-medium flex items-center justify-center gap-1 hover:gap-2 transition-all"
                              >
                                Lihat semua hasil <ChevronRight size={12} />
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {messages.length === 1 && (
                  <div className="space-y-2">
                    <div className="text-xs text-gray-400 text-center">
                      Coba tanyakan:
                    </div>

                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        onClick={() => setInput(prompt)}
                        className="w-full text-left px-3 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-600 hover:border-[#2563EB]/50 hover:bg-blue-50 hover:text-[#2563EB] transition-all"
                      >
                        "{prompt}"
                      </button>
                    ))}
                  </div>
                )}

                {showSuggestionPanel && (
                  <div className="px-1">
                    <div className="bg-blue-50 border border-blue-100 rounded-2xl p-3">
                      <div className=" px-2 flex justify-between">
                        <div className="text-xs font-semibold text-[#1E3A8A] mb-2">
                          Coba kebutuhan lainnya:
                        </div>
                        <button
                          onClick={() => {
                            setActionPanel("none");
                            setHasClickedSuggestions(false);
                          }}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <X size={14} />
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {QUICK_PROMPTS.map((prompt) => (
                          <button
                            key={prompt}
                            onClick={() => {
                              setInput(prompt);
                              setActionPanel("none");
                            }}
                            className="px-3 py-1.5 rounded-full bg-white border border-gray-200 text-xs hover:border-[#2563EB]"
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {shouldShowActionButtons && (
                <div className="flex gap-2 px-4 py-2">
                  <button
                    onClick={openSuggestions}
                    className="flex-1 px-3 py-2.5 rounded-full border border-gray-200 text-xs text-gray-600 hover:border-[#2563EB]/50 hover:bg-blue-50 hover:text-[#2563EB] transition-all shadow-sm"
                  >
                    Cari Lainnya
                  </button>

                  <button
                    onClick={openRequestForm}
                    className="flex-1 px-3 py-2.5 rounded-full border border-[#2563EB] bg-[#2563EB]/5 text-xs text-[#2563EB] hover:bg-[#2563EB] hover:text-white transition-all shadow-sm font-medium"
                  >
                    Buat Permintaan
                  </button>
                </div>
              )}

              <div className="p-3 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ketik kebutuhan Anda..."
                    className="flex-1 px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 placeholder-gray-400"
                    disabled={isTyping}
                  />

                  <button
                    onClick={sendMessage}
                    disabled={!input.trim() || isTyping}
                    className="w-10 h-10 rounded-xl bg-[#1E3A8A] text-white flex items-center justify-center hover:bg-[#1a3278] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send size={15} />
                  </button>
                </div>

                <div className="text-center mt-2">
                  <span className="text-[10px] text-gray-300">
                    Powered by VokaAI • Semantic Search Technology
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {actionPanel === "request" && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-gray-900/60 backdrop-blur-sm transition-opacity">
          <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl flex flex-col overflow-hidden max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between px-6 py-5 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB]">
              <div className="flex items-center gap-2">
                <Sparkles size={20} className="text-white" />
                <h3 className="text-lg font-semibold text-white">Buat Permintaan Kebutuhan</h3>
              </div>
              <button
                onClick={() => setActionPanel("none")}
                className="p-1.5 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700 ml-1">Nama Lengkap</label>
                  <input
                    placeholder="Masukkan nama"
                    value={requestForm.nama_pengirim}
                    onChange={(e) =>
                      setRequestForm({
                        ...requestForm,
                        nama_pengirim: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-shadow"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700 ml-1">Email</label>
                  <input
                    placeholder="Masukkan email aktif"
                    value={requestForm.email_pengirim}
                    onChange={(e) =>
                      setRequestForm({
                        ...requestForm,
                        email_pengirim: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-shadow"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700 ml-1">Nomor Telepon</label>
                  <input
                    placeholder="Misal: 08123456789"
                    value={requestForm.nomor_telepon_pengirim}
                    onChange={(e) =>
                      setRequestForm({
                        ...requestForm,
                        nomor_telepon_pengirim: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-shadow"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700 ml-1">Instansi / Organisasi</label>
                  <input
                    placeholder="Nama perusahaan atau instansi"
                    value={requestForm.instansi}
                    onChange={(e) =>
                      setRequestForm({
                        ...requestForm,
                        instansi: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-shadow"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700 ml-1">Deskripsi Kebutuhan</label>
                <textarea
                  rows={4}
                  placeholder="Ceritakan detail masalah atau inovasi yang sedang Anda cari..."
                  value={requestForm.deskripsi_masalah}
                  onChange={(e) =>
                    setRequestForm({
                      ...requestForm,
                      deskripsi_masalah: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 resize-none transition-shadow"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700 ml-1">Ekspektasi Solusi</label>
                <textarea
                  rows={3}
                  placeholder="Apa hasil akhir yang Anda harapkan?"
                  value={requestForm.ekspektasi_solusi}
                  onChange={(e) =>
                    setRequestForm({
                      ...requestForm,
                      ekspektasi_solusi: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 resize-none transition-shadow"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700 ml-1">Timeline (Opsional)</label>
                <input
                  placeholder="Berapa lama target pengerjaan inovasi ini?"
                  value={requestForm.timeline}
                  onChange={(e) =>
                    setRequestForm({
                      ...requestForm,
                      timeline: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-shadow"
                />
              </div>
            </div>

            <div className="px-6 py-5 border-t border-gray-100 bg-gray-50 flex justify-end gap-3 rounded-b-3xl">
              <button
                onClick={() => setActionPanel("none")}
                className="px-6 py-2.5 rounded-xl text-gray-600 font-medium hover:bg-gray-200 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={submitRequest}
                disabled={isSubmittingRequest}
                className="px-8 py-2.5 rounded-xl bg-[#1E3A8A] text-white font-medium hover:bg-[#17306f] disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md hover:shadow-lg"
              >
                {isSubmittingRequest ? "Mengirim..." : "Kirim Permintaan"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}