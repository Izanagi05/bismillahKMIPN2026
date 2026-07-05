import apiClient from "./api/client"; 

import type {
  NeedRequest,
  NeedRequestPayload,
} from "../types/needRequest";
import { ENDPOINTS } from "./api/endpoints";

export const needRequestService = {
  getAll(): Promise<NeedRequest[]> {
    return apiClient.get<NeedRequest[]>(
      ENDPOINTS.NEED_REQUESTS
    );
  },

  getById(id: number | string): Promise<NeedRequest> {
    return apiClient.get<NeedRequest>(
      ENDPOINTS.NEED_REQUEST_BY_ID(id)
    );
  },

  create(payload: NeedRequestPayload): Promise<NeedRequest> {
    return apiClient.post<NeedRequest>(
      ENDPOINTS.NEED_REQUEST_CREATE,
      payload
    );
  },

  update(
    id: number | string,
    payload: Partial<NeedRequestPayload>
  ): Promise<NeedRequest> {
    return apiClient.put<NeedRequest>(
      ENDPOINTS.NEED_REQUEST_UPDATE(id),
      payload
    );
  },

  delete(id: number | string): Promise<void> {
    return apiClient.delete<void>(
      ENDPOINTS.NEED_REQUEST_DELETE(id)
    );
  },
};

export default needRequestService;