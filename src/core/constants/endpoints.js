const metaEnv = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};
const browserHost = typeof window !== 'undefined' && window.location?.hostname ? window.location.hostname : 'localhost';
const defaultOrigin = `http://${browserHost}:5000`;

export const API_BASE_URL = metaEnv.VITE_API_BASE_URL || `${defaultOrigin}/api/v1`;
export const SOCKET_URL = metaEnv.VITE_SOCKET_URL || defaultOrigin;

export const ENDPOINTS = {
  SALON_OVERVIEW: '/salon/overview',
  SERIALS_LIVE: '/serials/live',
  SERIALS_BOOK: '/serials/book',
  SERIALS_TRACK: (phone) => `/serials/track/${encodeURIComponent(phone)}`,
  REVIEWS: '/reviews',
};
