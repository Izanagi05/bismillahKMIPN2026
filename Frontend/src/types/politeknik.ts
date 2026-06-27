export interface Politeknik {
  politeknik_id: number;
  nama: string;
  singkatan?: string;
  akreditasi?: string;
  logo_url?: string;
  website_url?: string;
  nomor_telepon?: string;
  email?: string;
  status_kemitraan?: boolean;
}

export interface Prodi {
  prodi_id: number;
  nama: string;
}

export interface PoliteknikProdi {
  politeknik_prodi_id: number;
  politeknik_id: number;
  prodi_id: number;
  politeknik?: Politeknik;
  prodi?: Prodi;
}
