import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './uiSlice.js';
import reviewReducer from '../features/reviews/slice/reviewSlice.js';
import salonReducer from '../features/salon_overview/slice/salonSlice.js';
import serialReducer from '../features/serial_booking/slice/serialSlice.js';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    salon: salonReducer,
    serial: serialReducer,
    reviews: reviewReducer,
  },
});
