import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { mapApiFieldErrors } from '../../../core/utils/validators.js';
import { createReviewApi, getReviewsApi } from '../api/reviewApi.js';

export const fetchReviews = createAsyncThunk('reviews/fetchAll', async (_, { rejectWithValue }) => {
  const res = await getReviewsApi({ page: 1, limit: 6 });
  if (!res.success) return rejectWithValue(res.message);
  return res.data;
});

export const fetchMoreReviews = createAsyncThunk('reviews/fetchMore', async (page, { rejectWithValue }) => {
  const res = await getReviewsApi({ page, limit: 6 });
  if (!res.success) return rejectWithValue(res.message);
  return res.data;
});

export const submitReview = createAsyncThunk('reviews/submit', async (payload, { rejectWithValue }) => {
  const res = await createReviewApi(payload);
  if (!res.success) {
    return rejectWithValue({ message: res.message, fieldErrors: mapApiFieldErrors(res.errors) });
  }
  return res.data;
});

const reviewSlice = createSlice({
  name: 'reviews',
  initialState: {
    reviews: [],
    stats: { averageRating: 0, totalReviews: 0 },
    pagination: { page: 1, limit: 6, total: 0, hasMore: false },
    loading: false,
    loadingMore: false,
    error: '',
    submitting: false,
    submitError: '',
    submitFieldErrors: {},
    modalOpen: false,
    allModalOpen: false,
  },
  reducers: {
    setReviewModalOpen(state, action) {
      state.modalOpen = Boolean(action.payload);
      if (action.payload) {
        state.submitError = '';
        state.submitFieldErrors = {};
      }
    },
    setAllReviewsModalOpen(state, action) {
      state.allModalOpen = Boolean(action.payload);
    },
    clearReviewErrors(state) {
      state.submitError = '';
      state.submitFieldErrors = {};
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchReviews.pending, (state) => {
        if (state.reviews.length === 0) state.loading = true;
        state.error = '';
      })
      .addCase(fetchReviews.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload?.reviews || [];
        state.stats = action.payload?.stats || { averageRating: 0, totalReviews: 0 };
        state.pagination = action.payload?.pagination || { page: 1, limit: 6, total: state.reviews.length, hasMore: false };
      })
      .addCase(fetchReviews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'রিভিউ লোড করা যায়নি';
      })
      .addCase(fetchMoreReviews.pending, (state) => {
        state.loadingMore = true;
      })
      .addCase(fetchMoreReviews.fulfilled, (state, action) => {
        state.loadingMore = false;
        const incoming = action.payload?.reviews || [];
        const seen = new Set(state.reviews.map((r) => r._id));
        state.reviews = [...state.reviews, ...incoming.filter((r) => !seen.has(r._id))];
        if (action.payload?.stats) state.stats = action.payload.stats;
        if (action.payload?.pagination) state.pagination = action.payload.pagination;
      })
      .addCase(fetchMoreReviews.rejected, (state) => {
        state.loadingMore = false;
      })
      .addCase(submitReview.pending, (state) => {
        state.submitting = true;
        state.submitError = '';
        state.submitFieldErrors = {};
      })
      .addCase(submitReview.fulfilled, (state) => {
        state.submitting = false;
        state.modalOpen = false;
      })
      .addCase(submitReview.rejected, (state, action) => {
        state.submitting = false;
        state.submitError = action.payload?.message || 'রিভিউ পাঠানো যায়নি';
        state.submitFieldErrors = action.payload?.fieldErrors || {};
      });
  },
});

export const { setReviewModalOpen, setAllReviewsModalOpen, clearReviewErrors } = reviewSlice.actions;
export default reviewSlice.reducer;
