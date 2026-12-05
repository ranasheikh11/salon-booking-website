import { useEffect } from 'react';
import { ChevronRight, MessageSquarePlus, Star } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks.js';
import { showSnackbar } from '../../../app/uiSlice.js';
import { AppButton } from '../../../core/widgets/AppButton.jsx';
import { AppEmptyState } from '../../../core/widgets/AppEmptyState.jsx';
import { AppLoader } from '../../../core/widgets/AppLoader.jsx';
import {
  clearReviewErrors, fetchMoreReviews, fetchReviews,
  setAllReviewsModalOpen, setReviewModalOpen, submitReview,
} from '../slice/reviewSlice.js';
import { AllReviewsModal } from './AllReviewsModal.jsx';
import { ReviewCard } from './ReviewCard.jsx';
import { ReviewModal } from './ReviewModal.jsx';

export function ReviewsSection() {
  const dispatch = useAppDispatch();
  const { barbers, services } = useAppSelector((s) => s.salon);
  const {
    reviews, stats, pagination, loading, loadingMore, error,
    submitting, submitError, submitFieldErrors, modalOpen, allModalOpen,
  } = useAppSelector((s) => s.reviews);

  useEffect(() => {
    if (!submitError) return undefined;
    const t = setTimeout(() => dispatch(clearReviewErrors()), 5000);
    return () => clearTimeout(t);
  }, [submitError, dispatch]);

  const handleSubmit = async (payload) => {
    const res = await dispatch(submitReview(payload));
    if (submitReview.fulfilled.match(res)) {
      dispatch(showSnackbar({ type: 'success', message: 'আপনার রিভিউ প্রকাশ হয়েছে! ধন্যবাদ।' }));
      dispatch(fetchReviews());
      return true;
    }
    dispatch(showSnackbar({ type: 'error', message: res.payload?.message || 'রিভিউ পাঠানো যায়নি' }));
    return false;
  };

  const previewReviews = reviews.slice(0, 3);
  const hasExtraReviews = stats.totalReviews > 3 || reviews.length > 3 || pagination?.hasMore;

  return (
    <section id="reviews" className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
      <div className="mb-3.5 flex flex-wrap items-end justify-between gap-2.5">
        <div>
          <h2 className="text-base font-bold text-ink sm:text-lg">কাস্টমার রিভিউ</h2>
          <p className="mt-0.5 text-[11px] text-muted sm:text-xs">
            {stats.totalReviews > 0 ? (
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                <span className="tabular-nums font-bold text-ink">{stats.averageRating}</span>
                <span>({stats.totalReviews}টি রিভিউয়ের ভিত্তিতে)</span>
              </span>
            ) : (
              'আমাদের সেবা নিয়ে কাস্টমারদের বাস্তব অভিজ্ঞতা'
            )}
          </p>
        </div>

        <AppButton variant="outline" size="sm" onClick={() => dispatch(setReviewModalOpen(true))}>
          <MessageSquarePlus className="h-3.5 w-3.5 text-accent" />
          রিভিউ দিন
        </AppButton>
      </div>

      {loading ? (
        <AppLoader label="রিভিউ লোড হচ্ছে..." />
      ) : error ? (
        <p className="rounded-xl border border-rose-700/50 bg-rose-950/60 px-3.5 py-2.5 text-xs font-medium text-rose-300">{error}</p>
      ) : reviews.length === 0 ? (
        <AppEmptyState icon={MessageSquarePlus} title="এখনো কোনো রিভিউ নেই" description="আমাদের সেবা নিয়ে আপনার প্রথম রিভিউটি শেয়ার করুন।" actionLabel="প্রথম রিভিউ দিন" onAction={() => dispatch(setReviewModalOpen(true))} />
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {previewReviews.map((rev) => <ReviewCard key={rev._id} review={rev} />)}
          </div>
          {hasExtraReviews && (
            <div className="mt-3.5 flex justify-center">
              <AppButton variant="secondary" size="sm" onClick={() => dispatch(setAllReviewsModalOpen(true))}>
                সব রিভিউ দেখুন ({stats.totalReviews || reviews.length}টি)
                <ChevronRight className="h-3.5 w-3.5 text-accent" />
              </AppButton>
            </div>
          )}
        </>
      )}

      <AllReviewsModal
        open={allModalOpen}
        reviews={reviews}
        stats={stats}
        hasMore={Boolean(pagination?.hasMore)}
        loadingMore={loadingMore}
        onLoadMore={() => dispatch(fetchMoreReviews((pagination?.page || 1) + 1))}
        onClose={() => dispatch(setAllReviewsModalOpen(false))}
      />

      <ReviewModal
        open={modalOpen}
        barbers={barbers}
        services={services}
        loading={submitting}
        apiError={submitError}
        apiFieldErrors={submitFieldErrors}
        onClose={() => dispatch(setReviewModalOpen(false))}
        onSubmit={handleSubmit}
      />
    </section>
  );
}
