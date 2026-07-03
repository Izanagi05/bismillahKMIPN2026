import { useState, useRef, useEffect } from "react";
import { Sparkles, Send, X, Minimize2, Maximize2, ChevronRight, ExternalLink } from "lucide-react";

interface Message {
  id: number;
  role: "user" | "ai";
  content: string;
  projects?: Array<{ id: number; title: string; campus: string; trl: number; match: number; category: string }>;
  isTyping?: boolean;
  action?: "ticket" | null;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: 0,
    role: "ai",
    content: "Halo! Saya VokaAI 👋 Saya bisa membantu Anda menemukan inovasi mahasiswa vokasi yang sesuai kebutuhan Anda. Ceritakan apa yang Anda butuhkan dalam bahasa sehari-hari!",
  },
];

const MOCK_RESPONSES: Record<string, Message> = {
  default: {
    id: 999,
    role: "ai",
    content: "Saya sedang mencari inovasi yang relevan dengan kebutuhan Anda dari database 3.800+ proyek mahasiswa vokasi Indonesia...",
    projects: [
      { id: 1, title: "AquaMonitor IoT", campus: "Politeknik Negeri Bandung", trl: 6, match: 94, category: "IoT Pertanian" },
      { id: 3, title: "CropScan AI", campus: "Politeknik Pertanian Samarinda", trl: 5, match: 87, category: "AgriTech" },
    ],
  },
  umkm: {
    id: 999,
    role: "ai",
    content: "Saya menemukan beberapa inovasi yang relevan untuk kebutuhan UMKM Anda:",
    projects: [
      { id: 2, title: "UMKMDigital Suite", campus: "PENS Surabaya", trl: 7, match: 97, category: "Manajemen Bisnis" },
      { id: 11, title: "EduTrack LMS Vokasi", campus: "Politeknik Harapan Bersama", trl: 7, match: 89, category: "EdTech" },
    ],
  },
  energi: {
    id: 999,
    role: "ai",
    content: "Berikut inovasi di bidang energi dan lingkungan yang kami rekomendasikan:",
    projects: [
      { id: 6, title: "EnerSolar MPPT", campus: "Politeknik Negeri Semarang", trl: 6, match: 96, category: "Energi Terbarukan" },
      { id: 12, title: "CompostBot Otomatis", campus: "Politeknik Negeri Malang", trl: 4, match: 82, category: "Lingkungan" },
    ],
  },
};

function getAIResponse(query: string): Promise<Message> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const lower = query.toLowerCase();
      let response: Message;
      if (lower.includes("umkm") || lower.includes("bisnis") || lower.includes("toko") || lower.includes("jualan")) {
        response = { ...MOCK_RESPONSES.umkm, id: Date.now() };
      } else if (lower.includes("energi") || lower.includes("solar") || lower.includes("listrik") || lower.includes("lingkungan") || lower.includes("sampah")) {
        response = { ...MOCK_RESPONSES.energi, id: Date.now() };
      } else {
        response = { ...MOCK_RESPONSES.default, id: Date.now() };
      }
      resolve(response);
    }, 1500);
  });
}

interface VokaAIProps {
  onNavigate: (page: string, data?: any) => void;
}

export function VokaAI({ onNavigate }: VokaAIProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasNotif, setHasNotif] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg: Message = { id: Date.now(), role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    setHasNotif(false);

    // Typing indicator
    const typingMsg: Message = { id: Date.now() + 1, role: "ai", content: "", isTyping: true };
    setMessages((prev) => [...prev, typingMsg]);

    const response = await getAIResponse(input);
    setMessages((prev) => [...prev.filter((m) => !m.isTyping), response]);
    setIsTyping(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const QUICK_PROMPTS = [
    "Saya butuh mesin pertanian otomatis",
    "Aplikasi untuk manajemen UMKM",
    "Sistem monitoring lingkungan",
  ];

  // Rotating tooltip messages
  const TOOLTIP_MESSAGES = [
    { emoji: "🔍", text: "Proyek yang kamu cari gak ada? Chat aku aja!" },
    { emoji: "🚀", text: "Temukan inovasi mahasiswa terbaik, gratis!" },
    { emoji: "🏫", text: "Aku bisa hubungin kamu ke kampus yang relevan" },
    { emoji: "💡", text: "Punya kebutuhan bisnis? Aku punya solusinya!" },
    { emoji: "✨", text: "3.800+ inovasi vokasi siap dieksplor bareng!" },
  ];
  const [tooltipIndex, setTooltipIndex] = useState(0);
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const [tooltipFade, setTooltipFade] = useState(true);

  useEffect(() => {
    if (isOpen) return;
    // Show tooltip after 2s initial delay
    const showTimer = setTimeout(() => setTooltipVisible(true), 2000);
    return () => clearTimeout(showTimer);
  }, [isOpen]);

  useEffect(() => {
    if (!tooltipVisible || isOpen) return;
    // Cycle messages every 4s
    const cycleTimer = setInterval(() => {
      setTooltipFade(false);
      setTimeout(() => {
        setTooltipIndex((i) => (i + 1) % TOOLTIP_MESSAGES.length);
        setTooltipFade(true);
      }, 300);
    }, 4000);
    return () => clearInterval(cycleTimer);
  }, [tooltipVisible, isOpen]);

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-50 flex items-end gap-3">

          {/* Tooltip Bubble */}
          {tooltipVisible && (
            <div
              className="relative mb-1"
              style={{
                opacity: tooltipFade ? 1 : 0,
                transform: tooltipFade ? "translateY(0) scale(1)" : "translateY(4px) scale(0.97)",
                transition: "opacity 0.3s ease, transform 0.3s ease",
              }}
            >
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 px-4 py-3 max-w-[220px] relative">
                {/* Close button */}
                <button
                  onClick={(e) => { e.stopPropagation(); setTooltipVisible(false); }}
                  className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                >
                  <X size={10} className="text-gray-500" />
                </button>

                {/* Gradient top bar */}
                <div className="w-6 h-0.5 rounded-full bg-gradient-to-r from-[#14B8A6] to-[#2563EB] mb-2" />

                <p className="text-[12px] font-medium text-gray-700 leading-snug" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  <span className="mr-1">{TOOLTIP_MESSAGES[tooltipIndex].emoji}</span>
                  {TOOLTIP_MESSAGES[tooltipIndex].text}
                </p>
                <button
                  onClick={() => { setIsOpen(true); setHasNotif(false); setTooltipVisible(false); }}
                  className="mt-2.5 w-full py-1.5 rounded-xl bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white text-[11px] font-semibold flex items-center justify-center gap-1 hover:opacity-90 transition-opacity"
                >
                  Chat sekarang <ChevronRight size={11} />
                </button>

                {/* Progress bar */}
                <div className="mt-2 w-full h-0.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#14B8A6] to-[#2563EB] rounded-full"
                    style={{ animation: "ai-tooltip-progress 4s linear infinite" }}
                  />
                </div>

                {/* Tail pointing right */}
                <div className="absolute right-[-7px] bottom-5 w-3 h-3 bg-white border-r border-t border-gray-100 rotate-45" />
              </div>
            </div>
          )}

          {/* Main Button */}
          <div className="relative">
            {/* Outer pulse ring */}
            <div className="absolute inset-0 rounded-full bg-[#14B8A6]/30 animate-ping" />
            {/* Inner glow ring */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#14B8A6]/20 to-[#2563EB]/20 animate-pulse" />

            <button
              onClick={() => { setIsOpen(true); setHasNotif(false); setTooltipVisible(false); }}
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

      {/* Chat Window */}
      {isOpen && (
        <div
          className={`fixed bottom-6 right-6 z-50 bg-white rounded-3xl shadow-2xl shadow-blue-900/20 border border-gray-100 flex flex-col transition-all duration-300 ${
            isMinimized ? "w-72 h-16" : "w-80 sm:w-96 h-[520px]"
          }`}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3.5 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] rounded-t-3xl">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
              <Sparkles size={18} className="text-white" />
            </div>
            <div className="flex-1">
              <div className="text-white text-sm font-semibold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>VokaAI</div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-blue-200 text-xs">Online • Siap membantu</span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1.5 text-white/60 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              >
                {isMinimized ? <Maximize2 size={14} /> : <Minimize2 size={14} />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-white/60 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} gap-2`}>
                    {msg.role === "ai" && (
                      <div className="w-7 h-7 rounded-full bg-gradient-to-r from-[#14B8A6] to-[#0d9488] flex items-center justify-center shrink-0 mt-1">
                        <Sparkles size={12} className="text-white" />
                      </div>
                    )}
                    <div className={`max-w-[80%] ${msg.role === "user" ? "" : ""}`}>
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
                            className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                              msg.role === "user"
                                ? "bg-[#1E3A8A] text-white rounded-tr-sm"
                                : "bg-gray-100 text-gray-700 rounded-tl-sm"
                            }`}
                          >
                            {msg.content}
                          </div>

                          {/* Project Recommendations */}
                          {msg.projects && msg.projects.length > 0 && (
                            <div className="mt-2 space-y-2">
                              {msg.projects.map((proj) => (
                                <div
                                  key={proj.id}
                                  onClick={() => onNavigate("project-detail", proj)}
                                  className="p-3 rounded-xl bg-white border border-gray-200 hover:border-[#14B8A6] hover:shadow-sm transition-all cursor-pointer group"
                                >
                                  <div className="flex items-start justify-between gap-2">
                                    <div className="flex-1">
                                      <div className="text-xs font-semibold text-gray-800 group-hover:text-[#1E3A8A]">{proj.title}</div>
                                      <div className="text-xs text-gray-400 mt-0.5">{proj.campus}</div>
                                      <div className="flex items-center gap-2 mt-1.5">
                                        <span className="px-1.5 py-0.5 rounded-full bg-[#14B8A6]/10 text-[#14B8A6] text-[10px] font-semibold">
                                          TRL {proj.trl}
                                        </span>
                                        <span className="text-[10px] text-gray-400">{proj.category}</span>
                                      </div>
                                    </div>
                                    <div className="text-right">
                                      <div className="text-sm font-bold text-[#14B8A6]">{proj.match}%</div>
                                      <div className="text-[10px] text-gray-400">cocok</div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                              <button
                                onClick={() => onNavigate("explore")}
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

                {/* Quick prompts (only when no user messages) */}
                {messages.length === 1 && (
                  <div className="space-y-2">
                    <div className="text-xs text-gray-400 text-center">Coba tanyakan:</div>
                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        onClick={() => { setInput(prompt); }}
                        className="w-full text-left px-3 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-600 hover:border-[#2563EB]/50 hover:bg-blue-50 hover:text-[#2563EB] transition-all"
                      >
                        "{prompt}"
                      </button>
                    ))}
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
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
                  <span className="text-[10px] text-gray-300">Powered by VokaAI • Semantic Search Technology</span>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
