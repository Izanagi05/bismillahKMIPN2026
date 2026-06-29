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
  NEED_REQUEST_CAMPUSES: '/need-request-campuses',
  NEED_REQUEST_CREATE: '/need-requests/create',
  NEED_REQUEST_FORWARD: '/need-request-campuses/create',
} as const;
