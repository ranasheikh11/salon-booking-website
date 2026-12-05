import { CheckCircle2 } from 'lucide-react';
import { formatDuration, formatPrice } from '../../../core/utils/formatters.js';
import { AppButton } from '../../../core/widgets/AppButton.jsx';

export function SerialTicketView({ serial, onDone, onTrackNow }) {
  return (
    <div className="space-y-4 py-2 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-700/50 bg-emerald-950/70 text-emerald-400">
        <CheckCircle2 className="h-7 w-7" />
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
          আপনার সিরিয়াল টোকেন
        </p>
        <p className="tabular-nums mt-1 text-4xl font-bold text-accent">
          #{serial.serialNumber}
        </p>
        <p className="mt-1 text-xs text-muted">
          {serial.customerName} &bull; {serial.customerPhone}
        </p>
      </div>

      <div className="rounded-xl border border-line bg-surface p-3.5 text-left text-xs">
        <div className="flex justify-between py-1">
          <span className="text-muted">সার্ভিসসমূহ</span>
          <span className="font-semibold text-ink">
            {serial.services?.map((s) => s.name).join(', ')}
          </span>
        </div>
        <div className="flex justify-between py-1">
          <span className="text-muted">মোট জনসংখ্যা</span>
          <span className="tabular-nums font-semibold text-ink">{serial.guestCount || 1} জন</span>
        </div>
        <div className="flex justify-between py-1">
          <span className="text-muted">আনুমানিক সময়</span>
          <span className="tabular-nums font-medium text-ink">
            {formatDuration(serial.estimatedDuration)}
          </span>
        </div>
        <div className="mt-1 flex justify-between border-t border-line pt-2">
          <span className="font-semibold text-ink">দোকানে পরিশোধযোগ্য (ক্যাশ / বিকাশ)</span>
          <span className="tabular-nums font-bold text-accent">
            {formatPrice(serial.totalAmount)}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <AppButton fullWidth onClick={() => onTrackNow(serial.customerPhone)}>
          লাইভ অবস্থান দেখুন
        </AppButton>
        <AppButton variant="outline" fullWidth onClick={onDone}>
          বন্ধ করুন
        </AppButton>
      </div>
    </div>
  );
}
