import apiClient from './api/client';
import { ENDPOINTS } from './api/endpoints';
import type { Politeknik, PoliteknikProdi, Prodi } from '../types/politeknik';

export const politeknikService = {
  getAll(): Promise<Politeknik[]> {
    return apiClient.get<Politeknik[]>(ENDPOINTS.POLITEKNIK);
  },

  getById(id: number | string): Promise<Politeknik> {
    return apiClient.get<Politeknik>(ENDPOINTS.POLITEKNIK_BY_ID(id));
  },

  create(payload: Partial<Politeknik>): Promise<Politeknik> {
    return apiClient.post<Politeknik>(ENDPOINTS.POLITEKNIK, payload);
  },

  update(id: number | string, payload: Partial<Politeknik>): Promise<Politeknik> {
    return apiClient.put<Politeknik>(ENDPOINTS.POLITEKNIK_BY_ID(id), payload);
  },

  delete(id: number | string): Promise<void> {
    return apiClient.delete<void>(ENDPOINTS.POLITEKNIK_BY_ID(id));
  },

  // Prodi (program studi)
  getAllProdi(): Promise<Prodi[]> {
    return apiClient.get<Prodi[]>(ENDPOINTS.PRODI);
  },

  // Politeknik-Prodi relationship
  getAllPoliteknikProdi(): Promise<PoliteknikProdi[]> {
    return apiClient.get<PoliteknikProdi[]>(ENDPOINTS.POLITEKNIK_PRODI);
  },

  getPoliteknikProdiById(id: number | string): Promise<PoliteknikProdi> {
    return apiClient.get<PoliteknikProdi>(ENDPOINTS.POLITEKNIK_PRODI_BY_ID(id));
  },
};

export default politeknikService;
