import { ENDPOINTS } from '../../../core/constants/endpoints.js';
import { networkCaller } from '../../../core/network/networkCaller.js';

export function getReviewsApi({ page = 1, limit = 6 } = {}) {
  return networkCaller({ url: ENDPOINTS.REVIEWS, method: 'GET', params: { page, limit } });
}

export function createReviewApi(payload) {
  return networkCaller({ url: ENDPOINTS.REVIEWS, method: 'POST', data: payload });
}
