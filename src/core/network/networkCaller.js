import axios from 'axios';
import { API_BASE_URL } from '../constants/endpoints.js';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

function normalizeError(error) {
  if (error.code === 'ECONNABORTED') {
    return {
      success: false,
      statusCode: 408,
      message: 'সার্ভার থেকে সাড়া পেতে দেরি হচ্ছে। ইন্টারনেট চেক করে আবার চেষ্টা করুন।',
      errors: [],
      data: null,
    };
  }

  if (!error.response) {
    return {
      success: false,
      statusCode: 0,
      message: 'সেলুন সার্ভারের সাথে সংযোগ পাওয়া যাচ্ছে না। ইন্টারনেট সংযোগ চেক করুন।',
      errors: [],
      data: null,
    };
  }

  const { status, data } = error.response;
  return {
    success: false,
    statusCode: status,
    message: data?.message || `রিকোয়েস্ট সফল হয়নি (কোড ${status})`,
    errors: Array.isArray(data?.errors) ? data.errors : [],
    data: null,
  };
}

const isDev = Boolean(import.meta.env?.DEV);

function getDeviceId() {
  try {
    if (typeof localStorage === 'undefined') return '';
    let id = localStorage.getItem('salon_device_id');
    if (!id) {
      id = `dev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem('salon_device_id', id);
    }
    return id;
  } catch {
    return '';
  }
}

export async function networkCaller({ url, method = 'GET', data, params }) {
  try {
    if (isDev) console.log(`[API ->] ${method} ${url}`, params || data || '');
    const deviceId = getDeviceId();
    const headers = deviceId ? { 'x-device-id': deviceId } : {};
    const response = await apiClient.request({ url, method, data, params, headers });
    if (isDev) console.log(`[API <-] ${response.status} ${method} ${url}`, response.data?.message || 'ok');
    return {
      success: true,
      statusCode: response.status,
      message: response.data?.message || 'সফল হয়েছে',
      data: response.data?.data ?? response.data,
      errors: [],
    };
  } catch (error) {
    const normalized = normalizeError(error);
    if (isDev) console.warn(`[API XX] ${normalized.statusCode} ${method} ${url}`, normalized.message);
    return normalized;
  }
}
