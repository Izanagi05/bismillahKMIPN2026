import { User } from "../types/user";
import apiClient from "./api/client";
import { ENDPOINTS } from "./api/endpoints"; 

export interface KaprodiCreatePayload {
  nama: string;
  email: string;
  no_telp?: string;
  password: string;
  prodi_id: number;
}

export interface KaprodiUpdatePayload {
  nama: string;
  email: string;
  no_telp?: string;
  prodi_id: number;
  is_active: boolean;
}

export const kaprodiService = {
  getAll(): Promise<User[]> {
    return apiClient.get<User[]>(
      ENDPOINTS.KAPRODIS
    );
  },

  getById(id: number | string): Promise<User> {
    return apiClient.get<User>(
      ENDPOINTS.KAPRODI(id)
    );
  },

  create(
    payload: KaprodiCreatePayload
  ): Promise<User> {
    return apiClient.post<User>(
      ENDPOINTS.KAPRODIS,
      payload
    );
  },

  update(
    id: number | string,
    payload: Partial<KaprodiUpdatePayload>
  ): Promise<User> {
    return apiClient.put<User>(
      ENDPOINTS.KAPRODI(id),
      payload
    );
  },

  delete(id: number | string): Promise<void> {
    return apiClient.delete<void>(
      ENDPOINTS.KAPRODI(id)
    );
  },
};

export default kaprodiService;