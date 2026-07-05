import apiClient from "./api/client"; 

import type {
  NeedRequestProdiForward,
  CreateNeedRequestProdiForwardPayload,
  UpdateNeedRequestProdiForwardPayload,
} from "../types/needRequestProdiForward";
import { ENDPOINTS } from "./api/endpoints";

export const needRequestProdiForwardService = {
  getAll() {
    return apiClient.get<NeedRequestProdiForward[]>(
      ENDPOINTS.NEED_REQUEST_PRODI_FORWARDS
    );
  },

  getById(forward_id: number | string) {
    return apiClient.get<NeedRequestProdiForward>(
      ENDPOINTS.NEED_REQUEST_PRODI_FORWARD(
        forward_id
      )
    );
  },

  create(payload: CreateNeedRequestProdiForwardPayload) {
    return apiClient.post<NeedRequestProdiForward>(
      ENDPOINTS.NEED_REQUEST_PRODI_FORWARDS,
      payload
    );
  },

  update(
    forward_id: number | string,
    payload: UpdateNeedRequestProdiForwardPayload
  ) {
    return apiClient.put<NeedRequestProdiForward>(
      ENDPOINTS.NEED_REQUEST_PRODI_FORWARD_UPDATE(
        forward_id
      ),
      payload
    );
  },

  delete(forward_id: number | string) {
    return apiClient.delete<void>(
      ENDPOINTS.NEED_REQUEST_PRODI_FORWARD_DELETE(
        forward_id
      )
    );
  },
};