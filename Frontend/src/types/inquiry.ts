export interface ProjectInquiry {
  inquiry_id: number;
  project_id: number;
  nama_pengirim: string;
  email_pengirim: string;
  nomor_telepon_pengirim?: string;
  instansi?: string;
  pesan: string;
  status: string;
  created_at: string;
  project?: { judul: string };
}

export interface NeedRequest {
  need_request_id: number;
  nama_perusahaan?: string;
  industri?: string;
  deskripsi_masalah: string;
  ekspektasi_solusi?: string;
  status: string;
  created_at: string;
}

export interface NeedRequestCampus {
  need_request_campus_id: number;
  need_request_id: number;
  politeknik_id: number;
  status: string;
  created_at: string;
  need_request?: NeedRequest;
}
