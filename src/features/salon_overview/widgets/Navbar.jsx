import { useState } from 'react';
import { Menu } from 'lucide-react';
import { SidebarDrawer } from './SidebarDrawer.jsx';

function buildMarqueeText(salon, liveStats) {
  const statusText =
    salon?.status === 'closed'
      ? 'সেলুন এখন বন্ধ আছে'
      : salon?.status === 'break'
      ? `বিরতি চলছে${salon?.breakNote ? `: ${salon.breakNote}` : ''}`
      : 'সেলুন এখন খোলা আছে';

  const seatsText = `খালি সিট ${liveStats?.availableSeats ?? 0}/${liveStats?.totalSeats ?? 0}টি`;
  const waitingText = `লাইনে অপেক্ষায় ${liveStats?.waitingCount ?? 0} জন`;
  const running = (liveStats?.runningSerials || []).map((s) => `#${s.serialNumber}`).join(', ');
  const runningText = running ? `চলমান সিরিয়াল ${running}` : 'সিট সরাসরি খালি';

  const items = [
    salon?.name || 'সেলুন স্টুডিও',
    statusText,
    `${seatsText} • ${waitingText} • ${runningText}`,
    'অনলাইনে কোনো অগ্রিম পেমেন্ট লাগবে না — কাজ শেষে দোকানে ক্যাশ, বিকাশ বা নগদে পেমেন্ট করুন',
  ];

  if (salon?.phone) items.push(`যোগাযোগ: ${salon.phone}`);
  return items.join('   •   ');
}

export function Navbar({ salon, liveStats, onOpenBooking }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const ticker = buildMarqueeText(salon, liveStats);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-3 py-2 sm:px-6">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="মেনু সাইডবার খুলুন"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink hover:bg-card cursor-pointer"
          >
            <Menu className="h-5 w-5 text-accent" />
          </button>

          <span className="h-5 w-px shrink-0 bg-line" aria-hidden="true" />

          <div className="min-w-0 flex-1 overflow-hidden py-1">
            <div className="animate-salon-marquee whitespace-nowrap text-xs font-medium text-ink sm:text-sm">
              <span className="px-4">{ticker}</span>
              <span className="px-4" aria-hidden="true">{ticker}</span>
            </div>
          </div>
        </div>
      </header>

      <SidebarDrawer
        open={sidebarOpen}
        salon={salon}
        onClose={() => setSidebarOpen(false)}
        onOpenBooking={onOpenBooking}
      />
    </>
  );
}
