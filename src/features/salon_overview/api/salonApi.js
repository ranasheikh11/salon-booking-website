import { ENDPOINTS } from '../../../core/constants/endpoints.js';
import { networkCaller } from '../../../core/network/networkCaller.js';

export function getSalonOverviewApi() {
  return networkCaller({ url: ENDPOINTS.SALON_OVERVIEW, method: 'GET' });
}
