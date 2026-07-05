// All API endpoints — single source of truth
export const ENDPOINTS = {
  // Auth
  LOGIN: '/login',
  LOGOUT: '/logout',
  USERLOGIN:'/me',

  // Projects
  PROJECTS: '/projects',
  PROJECT: (id: number | string) => `/projects/${id}`,

  // Politeknik
  POLITEKNIK: '/politeknik',
  POLITEKNIK_BY_ID: (id: number | string) => `/politeknik/${id}`,

  // Prodi
  PRODI: '/prodi',


KAPRODIS: '/campus/kaprodi',
KAPRODI: (id: number | string) =>
  `/campus/kaprodiById/${id}`,
  // PoliteknikProdi (prodi per kampus)
  POLITEKNIK_PRODI: '/politeknik-prodi',
  POLITEKNIK_PRODI_BY_ID: (id: number | string) => `/politeknik-prodi/${id}`,

  // Kategori
  KATEGORI: '/kategori',
  KATEGORI_BY_ID: (id: number | string) => `/kategori/${id}`,

  // Inquiries
  INQUIRIES: '/project-inquiries',
  INQUIRY_CREATE: '/project-inquiries/create',
  INQUIRY_UPDATE: (id: number | string) => `/project-inquiries/update/${id}`,

  // Need Requests
  NEED_REQUESTS: '/need-requests',
  NEED_REQUEST_BY_ID: (id: number | string) => `/need-request/${id}`,
  NEED_REQUEST_UPDATE: (id: number | string) => `/need-request-update/${id}`,
  NEED_REQUEST_DELETE: (id: number | string) => `/need-request-delete/${id}`,
  NEED_REQUEST_CREATE: '/need-requests/create',


 NEED_REQUEST_PRODI_FORWARDS: "/need-request-prodi-forwards",
  NEED_REQUEST_PRODI_FORWARD: (forward_id: number | string) =>
    `/need-request-prodi-forwards/${forward_id}`,
  NEED_REQUEST_PRODI_FORWARD_UPDATE: (forward_id: number | string) =>
    `/need-request-prodi-forwards/update/${forward_id}`,
  NEED_REQUEST_PRODI_FORWARD_DELETE: (forward_id: number | string) =>
    `/need-request-prodi-forwards/delete/${forward_id}`,

} as const;
