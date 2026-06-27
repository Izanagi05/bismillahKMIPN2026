import apiClient from './api/client';
import { ENDPOINTS } from './api/endpoints';
import type { ProjectInquiry, NeedRequest, NeedRequestCampus } from '../types/inquiry';

export const inquiryService = {
  // Project Inquiries
  getAll(): Promise<ProjectInquiry[]> {
    return apiClient.get<ProjectInquiry[]>(ENDPOINTS.INQUIRIES);
  },

  create(payload: {
    project_id: number;
    nama_pengirim: string;
    email_pengirim: string;
    nomor_telepon_pengirim?: string;
    instansi?: string;
    pesan: string;
    status?: string;
  }): Promise<ProjectInquiry> {
    return apiClient.post<ProjectInquiry>(ENDPOINTS.INQUIRY_CREATE, payload);
  },

  updateStatus(id: number | string, payload: Partial<ProjectInquiry>): Promise<ProjectInquiry> {
    return apiClient.post<ProjectInquiry>(ENDPOINTS.INQUIRY_UPDATE(id), payload);
  },

  // Need Requests (dari VokaAI / perusahaan)
  getAllNeedRequests(): Promise<NeedRequest[]> {
    return apiClient.get<NeedRequest[]>(ENDPOINTS.NEED_REQUESTS);
  },

  createNeedRequest(payload: {
    nama_perusahaan?: string;
    industri?: string;
    deskripsi_masalah: string;
    ekspektasi_solusi?: string;
  }): Promise<NeedRequest> {
    return apiClient.post<NeedRequest>(ENDPOINTS.NEED_REQUEST_CREATE, payload);
  },

  // Need Request Campuses (inbox campus-admin)
  getAllNeedRequestCampuses(): Promise<NeedRequestCampus[]> {
    return apiClient.get<NeedRequestCampus[]>(ENDPOINTS.NEED_REQUEST_CAMPUSES);
  },

  forwardToCampus(payload: { need_request_id: number; politeknik_id: number }): Promise<NeedRequestCampus> {
    return apiClient.post<NeedRequestCampus>(ENDPOINTS.NEED_REQUEST_FORWARD, payload);
  },
};

export default inquiryService;
