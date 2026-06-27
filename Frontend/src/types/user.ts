export interface User {
  user_id: number;
  role_id: number;
  role_name: string;
  politeknik_id?: number;
  politeknik_prodi_id?: number;
  politeknik_name?: string;
  prodi_name?: string;
  nama: string;
  email: string;
  no_telp?: string;
  foto_profil?: string;
  is_active: boolean;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export function getRolePage(roleName: string): string {
  if (roleName === 'superadmin') return 'superadmin';
  if (roleName === 'campus-admin') return 'campus-admin';
  if (roleName === 'kaprodi') return 'kaprodi';
  return 'landing';
}
