import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getSalonOverviewApi } from '../api/salonApi.js';

export const fetchSalonOverview = createAsyncThunk(
  'salon/fetchOverview',
  async (_, { rejectWithValue }) => {
    const res = await getSalonOverviewApi();
    if (!res.success) return rejectWithValue(res.message);
    return res.data;
  }
);

const initialState = {
  salon: null,
  liveStats: { totalSeats: 0, availableSeats: 0, activeBarbers: 0, waitingCount: 0, runningSerials: [] },
  seats: [],
  barbers: [],
  services: [],
  loading: true,
  error: '',
};

const salonSlice = createSlice({
  name: 'salon',
  initialState,
  reducers: {
    applySalonUpdate(state, action) {
      if (action.payload) state.salon = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSalonOverview.pending, (state) => {
        if (!state.salon) state.loading = true;
        state.error = '';
      })
      .addCase(fetchSalonOverview.fulfilled, (state, action) => {
        state.loading = false;
        state.salon = action.payload?.salon || null;
        state.liveStats = action.payload?.liveStats || initialState.liveStats;
        state.seats = action.payload?.seats || [];
        state.barbers = action.payload?.barbers || [];
        state.services = action.payload?.services || [];
      })
      .addCase(fetchSalonOverview.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'সেলুনের তথ্য লোড করা যায়নি';
      });
  },
});

export const { applySalonUpdate } = salonSlice.actions;
export default salonSlice.reducer;
