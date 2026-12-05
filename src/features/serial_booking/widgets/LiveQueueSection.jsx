import { ListOrdered } from 'lucide-react';
import { formatDuration } from '../../../core/utils/formatters.js';
import { AppCard } from '../../../core/widgets/AppCard.jsx';
import { AppEmptyState } from '../../../core/widgets/AppEmptyState.jsx';
import { AppLoader } from '../../../core/widgets/AppLoader.jsx';
import { StatusPill } from '../../../core/widgets/StatusPill.jsx';

function QueueRow({ item }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5 text-sm">
      <div className="flex min-w-0 items-center gap-3">
        <span className="tabular-nums flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/35 bg-surface text-xs font-bold text-accent">
          #{item.serialNumber}
        </span>
        <div className="min-w-0">
          <p className="truncate font-semibold text-ink">
            {item.customerName}
            {(item.guestCount || 1) > 1 && (
              <span className="ml-1.5 rounded-full border border-accent/35 bg-accent/15 px-2 py-0.5 text-[10px] font-bold text-accent">
                {item.guestCount} জন
              </span>
            )}
          </p>
          <p className="truncate text-xs text-muted">
            {item.assignedSeat?.label ? `${item.assignedSeat.label} • ` : ''}
            <span className="tabular-nums">{formatDuration(item.estimatedDuration)}</span>
          </p>
        </div>
      </div>
      <StatusPill status={item.status} />
    </div>
  );
}

export function LiveQueueSection({ running = [], waiting = [], loading = false, error = '' }) {
  const isEmpty = running.length === 0 && waiting.length === 0;

  return (
    <AppCard>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ListOrdered className="h-4 w-4 text-accent" />
          <h2 className="text-base font-bold text-ink">লাইভ সিরিয়াল বোর্ড</h2>
        </div>
        <span className="tabular-nums text-xs font-medium text-muted">
          {waiting.length} জন অপেক্ষায়
        </span>
      </div>

      {loading ? (
        <AppLoader label="লাইভ সিরিয়াল লোড হচ্ছে..." />
      ) : error ? (
        <p className="rounded-xl border border-rose-700/50 bg-rose-950/60 px-3.5 py-2.5 text-xs font-medium text-rose-300">{error}</p>
      ) : isEmpty ? (
        <AppEmptyState
          icon={ListOrdered}
          title="এখন লাইনে কোনো সিরিয়াল নেই"
          description="প্রথম সিরিয়াল নিয়ে সরাসরি চেয়ারে বসুন।"
        />
      ) : (
        <div className="divide-y divide-line">
          {running.map((item) => <QueueRow key={item._id} item={item} />)}
          {waiting.map((item) => <QueueRow key={item._id} item={item} />)}
        </div>
      )}
    </AppCard>
  );
}
