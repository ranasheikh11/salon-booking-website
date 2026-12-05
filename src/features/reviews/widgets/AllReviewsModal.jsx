import { Star, X } from 'lucide-react';
import { AppButton } from '../../../core/widgets/AppButton.jsx';
import { ReviewCard } from './ReviewCard.jsx';

export function AllReviewsModal({ open, reviews, stats, hasMore, loadingMore, onLoadMore, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 sm:items-center sm:p-4">
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-line bg-surface sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-5">
          <div>
            <h3 className="text-sm font-bold text-ink sm:text-base">সকল কাস্টমার রিভিউ</h3>
            <p className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] text-muted">
              <Star className="h-3.5 w-3.5 fill-accent text-accent" />
              <span className="tabular-nums font-bold text-ink">{stats.averageRating}</span>
              <span>(মোট {stats.totalReviews}টি রিভিউ)</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="রিভিউ তালিকা বন্ধ করুন"
            className="rounded-lg p-1.5 text-muted hover:bg-card cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-2.5 overflow-y-auto p-4 sm:p-5">
          {reviews.map((rev) => (
            <ReviewCard key={rev._id} review={rev} />
          ))}

          {hasMore && (
            <div className="pt-2 text-center">
              <AppButton variant="outline" size="sm" loading={loadingMore} onClick={onLoadMore}>
                আরও রিভিউ লোড করুন
              </AppButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
