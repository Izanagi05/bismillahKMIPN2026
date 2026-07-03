import { useState } from "react";
import {
  Building2, LayoutDashboard, Settings, MessageSquare, Globe,
  Search, Users, Send, CheckCircle, Clock, X, Briefcase, Lightbulb, User
} from "lucide-react";
import { CampusAdminSidebar } from "../../components/layout/CampusAdminSidebar";

interface AIInboxProps {
  onNavigate: (page: string) => void;
}

const AI_LEADS = [
  {
    id: 201,
    company: "Dinas Pendidikan Provinsi",
    industry: "Pemerintahan / Pendidikan",
    problemStatement: "Kami butuh platform untuk melacak distribusi dana BOS ke sekolah-sekolah di pelosok agar transparan dan real-time.",
    suggestedSolution: "Sistem Informasi Geografis (GIS) dan dashboard monitoring berbasis web dengan teknologi blockchain untuk keamanan data.",
    time: "2 jam lalu",
    status: "new",
  },
  {
    id: 202,
    company: "PT. Energi Hijau",
    industry: "Energi Terbarukan",
    problemStatement: "Mencari cara murah untuk memantau panel surya di 50 titik berbeda yang sering mengalami penurunan efisiensi karena debu.",
    suggestedSolution: "IoT sensor array dengan komunikasi LoRa dan aplikasi prediktif berbasis machine learning kapan waktu terbaik membersihkan panel.",
    time: "1 hari lalu",
    status: "new",
  },
  {
    id: 203,
    company: "RS. Medika Sejahtera",
    industry: "Kesehatan",
    problemStatement: "Sistem antrian BPJS sering down, kami butuh antrian offline-to-online yang ringan dan tidak bergantung pada internet cepat.",
    suggestedSolution: "Aplikasi berbasis Edge Computing dengan sinkronisasi asinkron menggunakan protokol MQTT ringan.",
    time: "2 hari lalu",
    status: "forwarded",
    forwardedTo: "Teknik Informatika",
  }
];

const PROGRAMS = [
  "Teknik Elektronika",
  "Teknik Informatika",
  "Teknik Mesin",
  "Teknik Sipil",
  "Akuntansi"
];

export function AIInbox({ onNavigate }: AIInboxProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLead, setSelectedLead] = useState<typeof AI_LEADS[0] | null>(null);
  const [forwardSuccess, setForwardSuccess] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState("");

  const filteredLeads = AI_LEADS.filter(l => 
    l.company.toLowerCase().includes(searchQuery.toLowerCase()) || 
    l.industry.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleForward = () => {
    if (!selectedProgram) return;
    setForwardSuccess(true);
    setTimeout(() => {
      setForwardSuccess(false);
      setSelectedLead(null);
    }, 2000);
  };

  return (
    <div className="flex h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <CampusAdminSidebar activePage="campus-admin-ai" onNavigate={onNavigate} />

      {/* ── Main Content ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-gray-900 font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "18px" }}>
              AI Needs Inbox
            </h1>
            <p className="text-gray-400 text-xs mt-0.5">Tiket kebutuhan publik (VokaAI) untuk diteruskan ke Prodi</p>
          </div>
        </header>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto">
            
            {/* Filters */}
            <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-5 flex items-center gap-3">
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5 border border-gray-200 flex-1">
                <Search size={16} className="text-gray-400" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari institusi atau industri..."
                  className="bg-transparent outline-none text-sm text-gray-600 placeholder-gray-400 w-full"
                />
              </div>
            </div>

            {/* List */}
            <div className="space-y-4">
              {filteredLeads.map((lead) => (
                <div key={lead.id} className="bg-white p-5 rounded-2xl border border-gray-100 hover:border-blue-100 transition-colors flex gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${lead.status === 'new' ? 'bg-blue-50 text-blue-600' : 'bg-gray-50 text-gray-400'}`}>
                    <MessageSquare size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{lead.company}</h3>
                        <div className="text-xs text-gray-500">{lead.industry}</div>
                      </div>
                      <span className="text-[11px] text-gray-400 flex items-center gap-1">
                        <Clock size={12} /> {lead.time}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2 mt-2 font-medium">"{lead.problemStatement}"</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {lead.status === 'new' ? (
                          <span className="text-[10px] px-2 py-1 rounded-md bg-blue-50 text-blue-600 font-semibold border border-blue-100">
                            Menunggu Diteruskan
                          </span>
                        ) : (
                          <span className="text-[10px] px-2 py-1 rounded-md bg-green-50 text-green-600 font-semibold border border-green-100 flex items-center gap-1">
                            <CheckCircle size={10} /> Diteruskan ke {lead.forwardedTo}
                          </span>
                        )}
                      </div>
                      {lead.status === 'new' && (
                        <button
                          onClick={() => { setSelectedLead(lead); setSelectedProgram(""); }}
                          className="text-xs bg-[#1E3A8A] text-white px-3 py-1.5 rounded-lg font-medium hover:bg-[#1a3278] transition-colors flex items-center gap-1.5"
                        >
                          Review & Teruskan <Send size={12} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {filteredLeads.length === 0 && (
                <div className="py-12 text-center">
                  <MessageSquare size={32} className="mx-auto text-gray-200 mb-3" />
                  <p className="text-gray-400 text-sm">Tidak ada tiket ditemukan.</p>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* ── Forward Modal ── */}
      {selectedLead && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col">
            {forwardSuccess ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                  <Send size={32} className="text-green-500" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Tiket Diteruskan!</h3>
                <p className="text-sm text-gray-500">Kebutuhan publik telah diteruskan ke Kaprodi {selectedProgram} untuk ditindaklanjuti menjadi Draft TA/PBL.</p>
              </div>
            ) : (
              <>
                <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Teruskan Kebutuhan AI</h3>
                  <button onClick={() => setSelectedLead(null)} className="p-2 text-gray-400 hover:bg-gray-100 rounded-xl transition-colors">
                    <X size={18} />
                  </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-5">
                  <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 mb-6">
                    <div className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Identitas Perusahaan</div>
                    <div className="text-sm text-gray-700 font-medium">{selectedLead.company}</div>
                    <div className="text-xs text-gray-500 mt-1">{selectedLead.industry}</div>
                  </div>

                  <div className="mb-6">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                      <Briefcase size={12} /> Pernyataan Masalah
                    </div>
                    <div className="bg-red-50/50 border border-red-100 rounded-2xl p-4 text-sm text-red-900 leading-relaxed">
                      {selectedLead.problemStatement}
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                      <Lightbulb size={12} /> Solusi yang Disarankan (AI)
                    </div>
                    <div className="bg-green-50/50 border border-green-100 rounded-2xl p-4 text-sm text-green-900 leading-relaxed">
                      {selectedLead.suggestedSolution}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center gap-1">
                      <User size={12} /> Teruskan Ke Program Studi
                    </label>
                    <select
                      value={selectedProgram}
                      onChange={(e) => setSelectedProgram(e.target.value)}
                      className="w-full px-3 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors bg-white font-medium"
                    >
                      <option value="" disabled>Pilih Program Studi yang Relevan</option>
                      {PROGRAMS.map((prog) => (
                        <option key={prog} value={prog}>{prog}</option>
                      ))}
                    </select>
                    <p className="text-[10px] text-gray-400 mt-2">
                      Kaprodi yang dipilih akan menerima tiket ini di "Formulir Minat" mereka untuk dikonversi menjadi Topik TA.
                    </p>
                  </div>
                </div>

                <div className="p-5 border-t border-gray-100 bg-white flex gap-3">
                  <button
                    onClick={() => setSelectedLead(null)}
                    className="flex-1 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors font-medium"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleForward}
                    disabled={!selectedProgram}
                    className="flex-1 py-3 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#1a3278] transition-colors flex justify-center items-center gap-2 disabled:opacity-50"
                  >
                    <Send size={16} /> Teruskan
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
