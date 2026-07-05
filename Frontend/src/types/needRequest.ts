export interface NeedRequest {
  need_request_id: number;
  nama_pengirim: string;
  email_pengirim: string;
  nomor_telepon_pengirim: string;
  instansi?: string | null;
  deskripsi_masalah: string;
  ekspektasi_solusi: string;
  timeline?: string | null;
  ringkasan_ai?: string | null;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface NeedRequestPayload {
  nama_pengirim: string;
  email_pengirim: string;
  nomor_telepon_pengirim: string;
  instansi?: string;
  deskripsi_masalah: string;
  ekspektasi_solusi: string;
  timeline?: string;
}