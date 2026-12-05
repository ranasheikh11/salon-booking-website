import { ENDPOINTS } from '../../../core/constants/endpoints.js';
import { networkCaller } from '../../../core/network/networkCaller.js';

export function getLiveQueueApi() {
  return networkCaller({ url: ENDPOINTS.SERIALS_LIVE, method: 'GET' });
}

export function bookSerialApi(payload) {
  return networkCaller({ url: ENDPOINTS.SERIALS_BOOK, method: 'POST', data: payload });
}

export function trackSerialApi(phone) {
  return networkCaller({ url: ENDPOINTS.SERIALS_TRACK(phone), method: 'GET' });
}
