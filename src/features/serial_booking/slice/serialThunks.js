import { createAsyncThunk } from '@reduxjs/toolkit';
import { mapApiFieldErrors } from '../../../core/utils/validators.js';
import { bookSerialApi, getLiveQueueApi, trackSerialApi } from '../api/serialApi.js';

export const fetchLiveQueue = createAsyncThunk('serial/fetchLive', async (_, { rejectWithValue }) => {
  const res = await getLiveQueueApi();
  if (!res.success) return rejectWithValue(res.message);
  return res.data;
});

export const bookOnlineSerial = createAsyncThunk(
  'serial/bookOnline',
  async (payload, { rejectWithValue }) => {
    const res = await bookSerialApi(payload);
    if (!res.success) {
      return rejectWithValue({
        message: res.message,
        fieldErrors: mapApiFieldErrors(res.errors),
      });
    }
    return res.data;
  }
);

export const trackSerialByPhone = createAsyncThunk(
  'serial/trackByPhone',
  async (phone, { rejectWithValue }) => {
    const res = await trackSerialApi(phone);
    if (!res.success) return rejectWithValue(res.message);
    return res.data;
  }
);
