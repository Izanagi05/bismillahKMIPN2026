export interface ProjectMember {
  member_id: number;
  project_id: number;
  nama: string;
  nim?: string;
  peran: string;
  foto_url?: string;
}

export interface ProjectSupervisor {
  supervisor_id: number;
  project_id: number;
  nama_dosen: string;
  nip?: string;
  spesialisasi?: string;
}

export interface Kategori {
  kategori_id: number;
  nama: string;
  deskripsi?: string;
}

export interface PoliteknikProdi {
  politeknik_prodi_id: number;
  politeknik_id: number;
  prodi_id: number;
  politeknik?: { politeknik_id: number; nama: string; logo_url?: string; website_url?: string };
  prodi?: { prodi_id: number; nama: string };
}

export interface Project {
  project_id: number;
  politeknik_prodi_id: number;
  kategori_id: number;
  judul: string;
  subtitle?: string;
  deskripsi_singkat?: string;
  deskripsi_detail?: string;
  thumbnail_url?: string;
  demo_url?: string;
  dokumentasi_url?: string;
  repository_url?: string;
  tags?: string;
  hardware_spec?: string;
  software_spec?: string;
  ml_spec?: string;
  awards?: string;
  jumlah_dilihat: number;
  jumlah_bookmark: number;
  is_published: boolean | number;
  created_at: string;
  updated_at: string;
  // Relations
  kategori?: Kategori;
  politeknik_prodi?: PoliteknikProdi;
  members?: ProjectMember[];
  supervisors?: ProjectSupervisor[];
}

export interface ProjectFormPayload {
  politeknik_prodi_id: number;
  kategori_id: number;
  judul: string;
  subtitle?: string;
  deskripsi: string;
  tags?: string;
  thumbnail_url?: string;
  demo_url?: string;
  dokumentasi_url?: string;
  repository_url?: string;
  hardware_spec?: string;
  software_spec?: string;
  ml_spec?: string;
  awards?: string;
  teamLeader: string;
  teamMembers?: string[];
  supervisorName?: string;
  supervisorSpec?: string;
  is_published: boolean;
}
