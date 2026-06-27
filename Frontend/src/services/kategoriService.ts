import apiClient from './api/client';
import { ENDPOINTS } from './api/endpoints';
import type { Kategori } from '../types/project';

export const kategoriService = {
  getAll(): Promise<Kategori[]> {
    return apiClient.get<Kategori[]>(ENDPOINTS.KATEGORI);
  },

  create(payload: { nama: string; deskripsi?: string }): Promise<Kategori> {
    return apiClient.post<Kategori>(ENDPOINTS.KATEGORI, payload);
  },

  update(id: number | string, payload: { nama?: string; deskripsi?: string }): Promise<Kategori> {
    return apiClient.put<Kategori>(ENDPOINTS.KATEGORI_BY_ID(id), payload);
  },

  delete(id: number | string): Promise<void> {
    return apiClient.delete<void>(ENDPOINTS.KATEGORI_BY_ID(id));
  },
};

export default kategoriService;
