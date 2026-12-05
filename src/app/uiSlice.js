import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    snackbar: { open: false, type: 'info', message: '' },
  },
  reducers: {
    showSnackbar(state, action) {
      state.snackbar = {
        open: true,
        type: action.payload?.type || 'info',
        message: action.payload?.message || '',
      };
    },
    hideSnackbar(state) {
      state.snackbar.open = false;
    },
  },
});

export const { showSnackbar, hideSnackbar } = uiSlice.actions;
export default uiSlice.reducer;
