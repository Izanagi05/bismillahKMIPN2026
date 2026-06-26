import { useState } from "react";
import { Bot, Key, Save, CheckCircle, ShieldAlert, Cpu } from "lucide-react";
import { SuperadminSidebar } from "../../components/layout/SuperadminSidebar";

interface AIManagementProps {
  onNavigate: (page: string, data?: any) => void;
}

export function AIManagement({ onNavigate }: AIManagementProps) {
  const [sidebarCollapsed] = useState(false);
  
  const [form, setForm] = useState({
    epicKey: "sk-epic-live-xxxx-xxxx",
    aiModel: "gpt-4-turbo",
    systemPrompt: "Anda adalah VokaAI, asisten virtual khusus ekosistem vokasi Indonesia yang pintar dan solutif. Anda membantu industri, publik, dan mahasiswa untuk menghubungkan kebutuhan dengan inovasi.",
  });

  const [formSuccess, setFormSuccess] = useState(false);

  const update = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = () => {
    if (!form.epicKey.trim()) return;
    setFormSuccess(true);
    setTimeout(() => {
      setFormSuccess(false);
    }, 3000);
  };

  const inputCls = "w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors bg-white";

  return (
    <div className="flex h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <SuperadminSidebar activePage="superadmin-ai-management" onNavigate={onNavigate} sidebarCollapsed={sidebarCollapsed} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-gray-900 font-bold text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Manajemen AI
            </h1>
            <p className="text-gray-400 text-xs mt-0.5">Kelola kredensial Epic Key dan konfigurasi AI untuk fitur VokaAI publik</p>
          </div>
          <button
            onClick={handleSubmit}
            disabled={!form.epicKey.trim()}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#1a3278] shadow-sm transition-colors disabled:opacity-50"
          >
            <Save size={16} />
            Simpan Konfigurasi
          </button>
        </header>

        {/* Body */}
        <div data-lenis-prevent="true" className="flex-1 overflow-y-auto" data-lenis-prevent="true p-6">
          <div className="max-w-4xl mx-auto space-y-6">

            {formSuccess && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
                <CheckCircle size={20} className="text-green-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-green-800">Konfigurasi Disimpan</div>
                  <div className="text-xs text-green-600 mt-0.5">Kredensial Epic Key dan pengaturan AI telah berhasil diperbarui dan diterapkan ke sistem.</div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-3 gap-6">
              
              <div className="col-span-2 space-y-6">
                {/* API Key Settings */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                      <Key size={18} />
                    </div>
                    <h2 className="text-base font-bold text-gray-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Kredensial API</h2>
                  </div>
                  
                  <div className="space-y-5">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5 flex justify-between">
                        <span>Epic Key (API Key) <span className="text-red-500">*</span></span>
                        <span className="text-[10px] text-gray-400">Environment: Production</span>
                      </label>
                      <div className="relative">
                        <Key size={16} className="absolute left-3 top-3 text-gray-400" />
                        <input 
                          type="password" 
                          value={form.epicKey} 
                          onChange={(e) => update("epicKey", e.target.value)} 
                          className={inputCls} 
                          placeholder="sk-epic-..."
                        />
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1.5">
                        Epic Key ini digunakan untuk memberikan daya pada VokaAI dan AI CMS Copilot di seluruh platform. Pastikan kunci ini memiliki limit kuota yang mencukupi.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Model AI Utama</label>
                      <div className="relative">
                        <Cpu size={16} className="absolute left-3 top-3 text-gray-400" />
                        <select 
                          value={form.aiModel} 
                          onChange={(e) => update("aiModel", e.target.value)} 
                          className={inputCls}
                        >
                          <option value="gpt-4-turbo">GPT-4 Turbo (Disarankan)</option>
                          <option value="gpt-4">GPT-4</option>
                          <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                          <option value="claude-3-opus">Claude 3 Opus</option>
                          <option value="claude-3-sonnet">Claude 3 Sonnet</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* System Prompt Settings */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                      <Bot size={18} />
                    </div>
                    <h2 className="text-base font-bold text-gray-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Karakter VokaAI (System Prompt)</h2>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Instruksi Dasar AI (System Prompt)</label>
                    <textarea 
                      value={form.systemPrompt} 
                      onChange={(e) => update("systemPrompt", e.target.value)} 
                      rows={5}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] resize-none transition-colors"
                      placeholder="Masukkan instruksi dasar yang akan mendikte bagaimana AI berperilaku..."
                    />
                    <p className="text-[11px] text-gray-500 mt-1.5 leading-relaxed">
                      System prompt akan dibaca oleh VokaAI sebelum merespons pengguna. Gunakan prompt ini untuk mendefinisikan batasan, nada bicara, dan tujuan utama AI di platform InnoForge.
                    </p>
                  </div>
                </div>
              </div>

              {/* Status & Info Sidebar */}
              <div className="space-y-6">
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-4">Status Layanan AI</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        VokaAI Chat
                      </div>
                      <span className="text-xs font-semibold text-green-600">Aktif</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        AI CMS Copilot
                      </div>
                      <span className="text-xs font-semibold text-green-600">Aktif</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        API Connection
                      </div>
                      <span className="text-xs font-semibold text-green-600">Terhubung</span>
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5">
                  <div className="flex gap-3">
                    <ShieldAlert size={18} className="text-amber-600 shrink-0" />
                    <div>
                      <h4 className="text-xs font-bold text-amber-800 mb-1">Keamanan API Key</h4>
                      <p className="text-[11px] text-amber-700 leading-relaxed">
                        API Key bersifat sensitif dan memberikan akses penuh ke penagihan akun penyedia AI. Jangan pernah membagikan key ini kepada siapapun. Sistem InnoForge mengenkripsi key ini di dalam database.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
