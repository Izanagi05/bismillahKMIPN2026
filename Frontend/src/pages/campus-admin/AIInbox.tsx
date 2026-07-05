import { useEffect, useMemo, useState } from "react";
import {
  MessageSquare,
  Search,
  Send,
  CheckCircle,
  Clock,
  X,
  Briefcase,
  Lightbulb,
  User,
  Target,
} from "lucide-react";

import { CampusAdminSidebar } from "../../components/layout/CampusAdminSidebar";

import needRequestService from "../../services/needRequestService";
// import needRequestForwardService from "../../services/needRequestForwardService";
import { politeknikService } from "../../services/politeknikService";

import { useAuth } from "../../hooks/useAuth";

interface AIInboxProps {
  onNavigate: (page: string) => void;
}

export function AIInbox({ onNavigate }: AIInboxProps) {
  const { user } = useAuth();

  const [searchQuery, setSearchQuery] = useState("");

  const [selectedLead, setSelectedLead] =
    useState<any | null>(null);

  const [forwardSuccess, setForwardSuccess] =
    useState(false);

  const [selectedProgram, setSelectedProgram] =
    useState<number | "">("");

  const [leads, setLeads] = useState<any[]>([]);
  const [prodiList, setProdiList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);

      const needRequests =
        await needRequestService.getAll();

      setLeads(needRequests || []);

      const politeknik_id =
        user?.politeknik_id;

      if (politeknik_id) {
        const politeknik =
          await politeknikService.getById(
            politeknik_id
          );

        setProdiList(
          politeknik?.prodis || []
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const keyword = searchQuery.toLowerCase();

      return (
        lead?.judul
          ?.toLowerCase()
          ?.includes(keyword) ||
        lead?.nama_pengirim
          ?.toLowerCase()
          ?.includes(keyword) ||
        lead?.kategori_nama
          ?.toLowerCase()
          ?.includes(keyword)
      );
    });
  }, [leads, searchQuery]);

  const parseAIJson = (value: string) => {
    try {
      return JSON.parse(value);
    } catch (e) {
      return null;
    }
  };

  const handleForward = async () => {
    if (!selectedLead || !selectedProgram)
      return;

    try {
      // await needRequestForwardService.create({
      //   need_request_id:
      //     selectedLead.id,
      //   politeknik_prodi_id:
      //     selectedProgram,
      //   status: "pending",
      // });

      setForwardSuccess(true);

      setTimeout(() => {
        setForwardSuccess(false);
        setSelectedLead(null);
        setSelectedProgram("");
        loadData();
      }, 2000);
    } catch (error) {
      console.error(error);
      alert(
        "Gagal meneruskan kebutuhan"
      );
    }
  };

  const selectedProgramName =
    prodiList.find(
      (p) =>
        p.politeknik_prodi_id ===
        selectedProgram
    )?.nama_prodi || "-";

  return (
    <div
      className="flex h-screen bg-gray-50"
      style={{
        fontFamily:
          "'Inter', sans-serif",
      }}
    >
      <CampusAdminSidebar
        activePage="campus-admin-ai"
        onNavigate={onNavigate}
      />

      {/* ── Main Content ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div>
            <h1
              className="text-gray-900 font-bold"
              style={{
                fontFamily:
                  "'Plus Jakarta Sans', sans-serif",
                fontSize: "18px",
              }}
            >
              AI Needs Inbox
            </h1>

            <p className="text-gray-400 text-xs mt-0.5">
              Tiket kebutuhan publik
              (VokaAI) untuk
              diteruskan ke Prodi
            </p>
          </div>
        </header>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-5xl mx-auto">
            {/* Filters */}
            <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-5 flex items-center gap-3">
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5 border border-gray-200 flex-1">
                <Search
                  size={16}
                  className="text-gray-400"
                />

                <input
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(
                      e.target.value
                    )
                  }
                  placeholder="Cari kebutuhan..."
                  className="bg-transparent outline-none text-sm text-gray-600 placeholder-gray-400 w-full"
                />
              </div>
            </div>

            {/* Loading */}
            {loading && (
              <div className="py-20 text-center text-gray-400 text-sm">
                Memuat data kebutuhan...
              </div>
            )}

            {/* List */}
            {!loading && (
              <div className="space-y-4">
                {filteredLeads.map(
                  (lead) => {
                    const aiData =
                      parseAIJson(
                        lead.ringkasan_ai
                      );

                    const structured =
                      aiData?.structured_need;

                    const sdgs =
                      aiData?.sdg_results ||
                      [];

                    return (
                      <div
                        key={lead.id}
                        className="bg-white p-5 rounded-2xl border border-gray-100 hover:border-blue-100 transition-colors flex gap-4"
                      >
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                            lead.status ===
                            "forwarded"
                              ? "bg-green-50 text-green-600"
                              : "bg-blue-50 text-blue-600"
                          }`}
                        >
                          <MessageSquare
                            size={20}
                          />
                        </div>

                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-1">
                            <div>
                              <h3
                                className="font-bold text-gray-900"
                                style={{
                                  fontFamily:
                                    "'Plus Jakarta Sans', sans-serif",
                                }}
                              >
                                {lead.judul}
                              </h3>

                              <div className="text-xs text-gray-500 mt-1">
                                {
                                  lead.nama_pengirim
                                }
                              </div>
                            </div>

                            <span className="text-[11px] text-gray-400 flex items-center gap-1">
                              <Clock
                                size={12}
                              />
                              {
                                lead.waktu_pelaporan
                              }
                            </span>
                          </div>

                          <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                            {
                              structured?.ringkasan
                            }
                          </p>

                          {/* SDGs */}
                          Relevan dengan beberapa sdgs berikut
                          {sdgs.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-2">
                              {sdgs
                                .slice(0, 3)
                                .map(
                                  (
                                    sdg: any,
                                    idx: number
                                  ) => (
                                    <div
                                      key={
                                        idx
                                      }
                                      className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-700 text-[11px] font-semibold"
                                    >
                                      {
                                        sdg.kode
                                      }{" "}
                                      •{" "}
                                      {
                                        sdg.nama
                                      }
                                    </div>
                                  )
                                )}
                            </div>
                          )}

                          <div className="mt-4 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              {lead.status ===
                              "forwarded" ? (
                                <span className="text-[10px] px-2 py-1 rounded-md bg-green-50 text-green-600 font-semibold border border-green-100 flex items-center gap-1">
                                  <CheckCircle
                                    size={
                                      10
                                    }
                                  />
                                  Sudah
                                  diteruskan
                                </span>
                              ) : (
                                <span className="text-[10px] px-2 py-1 rounded-md bg-blue-50 text-blue-600 font-semibold border border-blue-100">
                                  Menunggu
                                  Diteruskan
                                </span>
                              )}
                            </div>

                            {lead.status !==
                              "forwarded" && (
                              <button
                                onClick={() => {
                                  setSelectedLead(
                                    lead
                                  );

                                  setSelectedProgram(
                                    ""
                                  );
                                }}
                                className="text-xs bg-[#1E3A8A] text-white px-3 py-1.5 rounded-lg font-medium hover:bg-[#1a3278] transition-colors flex items-center gap-1.5"
                              >
                                Review &
                                Teruskan{" "}
                                <Send
                                  size={
                                    12
                                  }
                                />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  }
                )}

                {!loading &&
                  filteredLeads.length ===
                    0 && (
                    <div className="py-12 text-center">
                      <MessageSquare
                        size={32}
                        className="mx-auto text-gray-200 mb-3"
                      />

                      <p className="text-gray-400 text-sm">
                        Tidak ada
                        tiket
                        ditemukan.
                      </p>
                    </div>
                  )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Modal ── */}
      {selectedLead && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            {forwardSuccess ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                  <Send
                    size={32}
                    className="text-green-500"
                  />
                </div>

                <h3
                  className="font-bold text-gray-900 text-lg mb-2"
                  style={{
                    fontFamily:
                      "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  Tiket
                  Diteruskan!
                </h3>

                <p className="text-sm text-gray-500">
                  Kebutuhan
                  publik telah
                  diteruskan ke
                  Kaprodi{" "}
                  {
                    selectedProgramName
                  }
                  .
                </p>
              </div>
            ) : (
              <>
                <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                  <h3
                    className="font-bold text-gray-900"
                    style={{
                      fontFamily:
                        "'Plus Jakarta Sans', sans-serif",
                    }}
                  >
                    Review
                    Kebutuhan AI
                  </h3>

                  <button
                    onClick={() =>
                      setSelectedLead(
                        null
                      )
                    }
                    className="p-2 text-gray-400 hover:bg-gray-100 rounded-xl transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-5">
                  {(() => {
                    const aiData =
                      parseAIJson(
                        selectedLead.ringkasan_ai
                      );

                    const structured =
                      aiData?.structured_need;

                    const sdgs =
                      aiData?.sdg_results ||
                      [];

                    return (
                      <>
                        {/* Ringkasan */}
                        <div className="mb-6">
                          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                            <Briefcase
                              size={
                                12
                              }
                            />
                            Ringkasan
                            Kebutuhan
                          </div>

                          <div className="bg-red-50/50 border border-red-100 rounded-2xl p-4 text-sm text-red-900 leading-relaxed">
                            {
                              structured?.ringkasan
                            }
                          </div>
                        </div>

                        {/* Inti Masalah */}
                        <div className="mb-6">
                          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                            <Target
                              size={
                                12
                              }
                            />
                            Inti
                            Masalah
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {structured?.inti_masalah?.map(
                              (
                                item: string,
                                idx: number
                              ) => (
                                <div
                                  key={
                                    idx
                                  }
                                  className="px-3 py-1 rounded-lg bg-orange-50 border border-orange-100 text-orange-700 text-xs font-semibold"
                                >
                                  {
                                    item
                                  }
                                </div>
                              )
                            )}
                          </div>
                        </div>

                        {/* AI + SDGs */}
                        <div className="mb-6">
                          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                            <Lightbulb
                              size={
                                12
                              }
                            />
                            Usulan AI
                            dengan
                            Referensi
                            SDGs
                          </div>

                          <div className="bg-green-50/50 border border-green-100 rounded-2xl p-4">
                            <div className="text-sm text-green-900 leading-relaxed">
                              AI
                              merekomendasikan
                              pengembangan
                              solusi
                              berbasis{" "}
                              <span className="font-semibold">
                                {
                                  structured?.domain_awal
                                }
                              </span>{" "}
                              untuk
                              membantu{" "}
                              {structured?.tujuan_user?.join(
                                ", "
                              )}
                              .
                            </div>

                            {sdgs.length >
                              0 && (
                              <div className="mt-4 space-y-2">
                                {sdgs.map(
                                  (
                                    sdg: any,
                                    idx: number
                                  ) => (
                                    <div
                                      key={
                                        idx
                                      }
                                      className="flex items-center justify-between px-3 py-2 rounded-xl bg-white border border-green-100"
                                    >
                                      <div>
                                        <div className="text-sm font-semibold text-gray-800">
                                          {
                                            sdg.kode
                                          }
                                        </div>

                                        <div className="text-xs text-gray-500">
                                          {
                                            sdg.nama
                                          }
                                        </div>
                                      </div>

                                      <div className="text-xs font-bold text-green-600">
                                        {(
                                          sdg.score *
                                          100
                                        ).toFixed(
                                          0
                                        )}
                                        %
                                      </div>
                                    </div>
                                  )
                                )}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Select Prodi */}
                        <div>
                          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center gap-1">
                            <User
                              size={
                                12
                              }
                            />
                            Teruskan
                            Ke Program
                            Studi
                          </label>

                          <select
                            value={
                              selectedProgram
                            }
                            onChange={(
                              e
                            ) =>
                              setSelectedProgram(
                                Number(
                                  e
                                    .target
                                    .value
                                )
                              )
                            }
                            className="w-full px-3 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#2563EB] transition-colors bg-white font-medium"
                          >
                            <option
                              value=""
                              disabled
                            >
                              Pilih
                              Program
                              Studi
                            </option>

                            {prodiList.map(
                              (
                                prodi
                              ) => (
                                <option
                                  key={
                                    prodi.politeknik_prodi_id
                                  }
                                  value={
                                    prodi.politeknik_prodi_id
                                  }
                                >
                                  {
                                    prodi.nama_prodi
                                  }
                                </option>
                              )
                            )}
                          </select>
                        </div>
                      </>
                    );
                  })()}
                </div>

                <div className="p-5 border-t border-gray-100 bg-white flex gap-3">
                  <button
                    onClick={() =>
                      setSelectedLead(
                        null
                      )
                    }
                    className="flex-1 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors font-medium"
                  >
                    Batal
                  </button>

                  <button
                    onClick={
                      handleForward
                    }
                    disabled={
                      !selectedProgram
                    }
                    className="flex-1 py-3 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#1a3278] transition-colors flex justify-center items-center gap-2 disabled:opacity-50"
                  >
                    <Send
                      size={16}
                    />
                    Teruskan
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