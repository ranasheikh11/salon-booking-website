import { Armchair } from 'lucide-react';
import { AppCard } from '../../../core/widgets/AppCard.jsx';
import { AppEmptyState } from '../../../core/widgets/AppEmptyState.jsx';
import { StatusPill } from '../../../core/widgets/StatusPill.jsx';

export function SeatsStrip({ seats = [] }) {
  return (
    <section id="seats" className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-ink">লাইভ সিট স্ট্যাটাস</h2>
          <p className="text-xs text-muted">সিট খালি বা ব্যস্ত হলে সাথে সাথে আপডেট হয়</p>
        </div>
      </div>

      {seats.length === 0 ? (
        <AppEmptyState
          icon={Armchair}
          title="এখনো কোনো সিট যোগ করা হয়নি"
          description="সেলুনের সিটের তথ্য অ্যাডমিন থেকে যোগ করলে এখানে দেখাবে।"
        />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {seats.map((seat) => (
            <AppCard key={seat._id} className="p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="tabular-nums text-sm font-bold text-ink">
                  {seat.label || `সিট ${seat.seatNumber}`}
                </span>
                <StatusPill status={seat.status} />
              </div>
              <p className="mt-2 truncate text-xs text-muted">
                {seat.assignedBarber?.name ? `স্টাইলিস্ট: ${seat.assignedBarber.name}` : 'স্টাইলিস্ট নির্ধারিত নয়'}
              </p>
            </AppCard>
          ))}
        </div>
      )}
    </section>
  );
}
