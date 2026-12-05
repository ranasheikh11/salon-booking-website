import { createSlice } from '@reduxjs/toolkit';
import { bookOnlineSerial, fetchLiveQueue, trackSerialByPhone } from './serialThunks.js';

const initialState = {
  running: [],
  waiting: [],
  liveLoading: false,
  liveError: '',
  selectedServiceIds: [],
  preferredBarberId: '',
  bookingOpen: false,
  bookingLoading: false,
  bookingError: '',
  bookingFieldErrors: {},
  bookedSerial: null,
  trackLoading: false,
  trackError: '',
  trackedResult: null,
};

const serialSlice = createSlice({
  name: 'serial',
  initialState,
  reducers: {
    setBookingOpen(state, action) {
      state.bookingOpen = Boolean(action.payload);
      if (action.payload) {
        state.bookingError = '';
        state.bookingFieldErrors = {};
      }
    },
    toggleServiceSelection(state, action) {
      const id = action.payload;
      if (state.selectedServiceIds.includes(id)) {
        state.selectedServiceIds = state.selectedServiceIds.filter((item) => item !== id);
      } else {
        state.selectedServiceIds.push(id);
      }
      if (state.bookingFieldErrors.serviceIds) delete state.bookingFieldErrors.serviceIds;
    },
    setPreferredBarber(state, action) {
      state.preferredBarberId = action.payload || '';
    },
    clearBookingErrors(state) {
      state.bookingError = '';
      state.bookingFieldErrors = {};
    },
    clearTrackError(state) {
      state.trackError = '';
    },
    clearBookedTicket(state) {
      state.bookedSerial = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLiveQueue.pending, (state) => {
        state.liveLoading = state.running.length === 0 && state.waiting.length === 0;
        state.liveError = '';
      })
      .addCase(fetchLiveQueue.fulfilled, (state, action) => {
        state.liveLoading = false;
        state.running = action.payload?.running || [];
        state.waiting = action.payload?.waiting || [];
      })
      .addCase(fetchLiveQueue.rejected, (state, action) => {
        state.liveLoading = false;
        state.liveError = action.payload || 'লাইভ সিরিয়াল লোড করা যায়নি';
      })
      .addCase(bookOnlineSerial.pending, (state) => {
        state.bookingLoading = true;
        state.bookingError = '';
        state.bookingFieldErrors = {};
      })
      .addCase(bookOnlineSerial.fulfilled, (state, action) => {
        state.bookingLoading = false;
        state.bookedSerial = action.payload;
        state.selectedServiceIds = [];
        state.preferredBarberId = '';
      })
      .addCase(bookOnlineSerial.rejected, (state, action) => {
        state.bookingLoading = false;
        state.bookingError = action.payload?.message || 'বুকিং সম্পন্ন করা যায়নি';
        state.bookingFieldErrors = action.payload?.fieldErrors || {};
      })
      .addCase(trackSerialByPhone.pending, (state) => {
        state.trackLoading = true;
        state.trackError = '';
      })
      .addCase(trackSerialByPhone.fulfilled, (state, action) => {
        state.trackLoading = false;
        state.trackedResult = action.payload;
      })
      .addCase(trackSerialByPhone.rejected, (state, action) => {
        state.trackLoading = false;
        state.trackedResult = null;
        state.trackError = action.payload || 'এই নম্বরে আজ কোনো সিরিয়াল পাওয়া যায়নি';
      });
  },
});

export { bookOnlineSerial, fetchLiveQueue, trackSerialByPhone };
export const {
  setBookingOpen,
  toggleServiceSelection,
  setPreferredBarber,
  clearBookingErrors,
  clearTrackError,
  clearBookedTicket,
} = serialSlice.actions;

export default serialSlice.reducer;
