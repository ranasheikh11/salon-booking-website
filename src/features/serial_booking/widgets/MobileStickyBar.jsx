import { CalendarPlus } from 'lucide-react';
import { formatPrice } from '../../../core/utils/formatters.js';
import { AppButton } from '../../../core/widgets/AppButton.jsx';

export function MobileStickyBar({ selectedCount, totalAmount, isClosed, onOpenBooking }) {
  return (
    <>
      <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-line bg-bg/95 px-4 py-2 backdrop-blur-sm sm:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] text-muted">
              {selectedCount > 0 ? `${selectedCount}টি সার্ভিস সিলেক্টেড` : 'চুল বা দাড়ি কাটাবেন?'}
            </p>
            <p className="tabular-nums text-xs font-bold text-ink">
              {selectedCount > 0 ? formatPrice(totalAmount) : 'কোনো অগ্রিম পেমেন্ট নেই'}
            </p>
          </div>
          <AppButton size="sm" onClick={onOpenBooking} disabled={isClosed} className="rounded-full px-4">
            {isClosed ? 'বন্ধ' : 'সিরিয়াল নিন'}
          </AppButton>
        </div>
      </div>

      <div className="fixed right-6 bottom-6 z-30 hidden sm:block">
        <AppButton
          onClick={onOpenBooking}
          disabled={isClosed}
          className="rounded-full px-5 py-3 shadow-xl"
        >
          <CalendarPlus className="h-4 w-4" />
          {isClosed
            ? 'বুকিং বন্ধ আছে'
            : selectedCount > 0
            ? `সিরিয়াল নিন (${selectedCount}টি • ${formatPrice(totalAmount)})`
            : 'এখনই সিরিয়াল নিন'}
        </AppButton>
      </div>
    </>
  );
}
