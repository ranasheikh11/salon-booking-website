import { Star } from 'lucide-react';
import { AppCard } from '../../../core/widgets/AppCard.jsx';

function ReviewStars({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`h-3.5 w-3.5 ${n <= rating ? 'fill-accent text-accent' : 'text-line'}`} />
      ))}
    </div>
  );
}

export function ReviewCard({ review }) {
  return (
    <AppCard className="flex flex-col justify-between gap-2.5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <ReviewStars rating={review.rating} />
          {review.serviceName && (
            <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-[10px] font-medium text-muted sm:text-[11px]">
              {review.serviceName}
            </span>
          )}
        </div>
        <p className="mt-2 text-xs leading-relaxed text-ink sm:text-sm">&ldquo;{review.comment}&rdquo;</p>
      </div>
      <div className="flex items-center justify-between border-t border-line pt-2 text-[11px] text-muted sm:text-xs">
        <span className="font-semibold text-ink">{review.customerName}</span>
        {review.barber?.name && <span>স্টাইলিস্ট: {review.barber.name}</span>}
      </div>
    </AppCard>
  );
}
