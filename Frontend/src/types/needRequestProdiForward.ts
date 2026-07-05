export interface NeedRequestProdiForward {
  forward_id: number;
  need_request_id: number;
  politeknik_prodi_id: number;
  forwarded_by_user_id: number;
  status: string;
  forwarded_at: string;
}

export interface CreateNeedRequestProdiForwardPayload {
  need_request_id: number;
  politeknik_prodi_id: number;
  forwarded_by_user_id: number;
  status: string;
  forwarded_at: string;
}

export interface UpdateNeedRequestProdiForwardPayload {
  need_request_id?: number;
  politeknik_prodi_id?: number;
  forwarded_by_user_id?: number;
  status?: string;
  forwarded_at?: string;
}